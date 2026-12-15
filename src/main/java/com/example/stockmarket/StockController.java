
package com.example.stockmarket;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@RestController
@RequestMapping("/api")
public class StockController {

    @Value("${ALPHA_VANTAGE_API_KEY:}")
    private String apiKey;

    private final HttpClient client = HttpClient.newHttpClient();

    private final ObjectMapper mapper = new ObjectMapper();

    private final Map<String, CacheItem> cache =
            new ConcurrentHashMap<>();

    private record CacheItem(
            long expiresAt,
            Map<String, Object> payload
    ) {}

    public record Point(
            String date,
            double open,
            double high,
            double low,
            double close,
            double volume
    ) {}

    @GetMapping("/crypto/{symbol}")
    public Map<String, Object> crypto(
            @PathVariable String symbol) throws Exception {

        symbol = symbol.toUpperCase(Locale.ROOT);

        if (!symbol.matches("[A-Z0-9.\\-]{1,15}"))
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid cryptocurrency symbol");

        CacheItem saved = cache.get(symbol);

        // Cache is the temporary storage for cryptocurrency data.

        if (saved != null &&
                saved.expiresAt() > System.currentTimeMillis())
            return saved.payload();

        if (apiKey.isBlank())
            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "Set ALPHA_VANTAGE_API_KEY to load cryptocurrency data");

        String url = "https://www.alphavantage.co/query?function=DIGITAL_CURRENCY_DAILY&symbol="
                + symbol + "&market=USD&apikey=" + apiKey;

        HttpRequest request = HttpRequest.newBuilder(URI.create(url))
                .timeout(Duration.ofSeconds(20))
                .GET()
                .build();

        HttpResponse<String> response;

        try {
            response = client.send(
                    request,
                    HttpResponse.BodyHandlers.ofString());
        } catch (Exception e) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_GATEWAY,
                    "Market provider unavailable");
        }

        if (response.statusCode() != 200)
            throw new ResponseStatusException(
                    HttpStatus.BAD_GATEWAY,
                    "Market provider returned "
                            + response.statusCode());

        JsonNode root = mapper.readTree(response.body());

        JsonNode series = root.path("Time Series (Digital Currency Daily)");

        if (!series.isObject() || series.isEmpty())
            throw new ResponseStatusException(
                    HttpStatus.BAD_GATEWAY,
                    root.path("Information")
                            .asText(root.path("Note")
                                    .asText(root.path("Error Message")
                                            .asText("No data for symbol or provider limit reached"))));

        List<Point> points = new ArrayList<>();

        Iterator<String> dates = series.fieldNames();

        while (dates.hasNext()) {

            String date = dates.next();
            JsonNode d = series.get(date);

            points.add(new Point(
                    date,
                    readPrice(d, "1. open", "1a. open (USD)"),
                    readPrice(d, "2. high", "2a. high (USD)"),
                    readPrice(d, "3. low", "3a. low (USD)"),
                    readPrice(d, "4. close", "4a. close (USD)"),
                    d.path("5. volume").asDouble()));
        }

        points.sort(Comparator.comparing(Point::date));

        Point last = points.get(points.size() - 1);

        double previous = points.size() > 1
                ? points.get(points.size() - 2).close()
                : last.close();

        double change = last.close() - previous;

        double pct = previous == 0
                ? 0
                : 100 * change / previous;

        int count = Math.min(20, points.size());

        double sma = points.subList(
                        points.size() - count, points.size())
                .stream()
                .mapToDouble(Point::close)
                .average()
                .orElse(last.close());

        String trend = last.close() > sma * 1.01
                ? "Bullish"
                : last.close() < sma * .99
                ? "Bearish"
                : "Neutral";

        String explanation = "The latest close is "
                + (last.close() >= sma ? "above" : "below")
                + " the " + count
                + "-day simple moving average. "
                + "This is a historical trend indicator, "
                + "not a prediction or recommendation to trade.";

        Map<String, Object> result = new LinkedHashMap<>();

        result.put("symbol", symbol);
        result.put("asOf", last.date());
        result.put("currency", "USD");

        result.put("price", last.close());
        result.put("change", change);
        result.put("changePercent", pct);

        result.put("high", last.high());
        result.put("low", last.low());
        result.put("volume", last.volume());

        result.put("sma20", sma);
        result.put("trend", trend);
        result.put("analysis", explanation);
        result.put("points", points);

        result.put("source",
                "Alpha Vantage daily cryptocurrency historical data; not live");

        cache.put(symbol, new CacheItem(
                System.currentTimeMillis() + 60 * 60 * 1000,
                result));

        return result;
    }

    // Read cryptocurrency prices from the provider response.

    private double readPrice(JsonNode data,
                             String field,
                             String alternateField) {

        double price = data.path(field).asDouble(Double.NaN);

        if (!Double.isFinite(price))
            price = data.path(alternateField).asDouble(Double.NaN);

        if (!Double.isFinite(price) || price <= 0)
            throw new ResponseStatusException(
                    HttpStatus.BAD_GATEWAY,
                    "Invalid cryptocurrency price data");

        return price;
    }

    // Connect historical cryptocurrency data to ForecastService.

    @GetMapping("/forecast/{symbol}")
    public Map<String, Object> forecast(
            @PathVariable String symbol,
            @RequestParam(defaultValue = "7") int horizon)
            throws Exception {

        if (horizon < 1 || horizon > 10)
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Horizon must be 1-10 days");

        Map<String, Object> data = crypto(symbol);

        List<?> points = (List<?>) data.get("points");

        List<ForecastService.Observation> observations =
                new ArrayList<>();

        for (Object item : points) {

            Point point = (Point) item;

            observations.add(
                    new ForecastService.Observation(
                            point.date(),
                            point.close()));
        }

        try {
            return ForecastService.forecast(
                    observations, horizon);
        } catch (IllegalArgumentException e) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    e.getMessage());
        }
    }
}
