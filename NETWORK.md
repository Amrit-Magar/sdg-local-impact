# Network and Deployment Report

## Live website

https://amrit-magar.github.io/sdg-local-impact/

The website is published through GitHub Pages and uses HTTPS.

## Browser network inspection

I inspected the live website using Chrome Developer Tools (Network tab).

| Request | HTTP method | Status | Notes |
|---|---|---|---|
| Main page (`sdg-local-impact/`) | GET | 304 Not Modified | The browser had a cached copy. The server confirmed that the resource had not changed, so the cached copy could be reused. |
| `data.json` | GET | 200 OK | The JSON file was successfully returned. |

## Response headers

The following response headers were observed on the `data.json` request:

1. **Cache-Control: `max-age=600`** — The response can be cached for up to 600 seconds (10 minutes).
2. **Content-Type: `application/json; charset=utf-8`** — The response is JSON data encoded using UTF-8.
3. **Content-Encoding: `gzip`** — The response is compressed with gzip to reduce the amount of data transferred.

## Second load and caching

After reloading the page, the main page request showed **304 Not Modified**. This means the browser could reuse its cached copy because the resource had not changed.

The `data.json` request showed **200 OK** and was marked as **(disk cache)**, with a displayed load time of 7 ms. This means the browser served the JSON file from its local disk cache rather than downloading it again.

## URL anatomy

For the website URL, `https://amrit-magar.github.io/sdg-local-impact/`:

- **Scheme:** `https` — the secure web protocol used to access the website.
- **Host:** `amrit-magar.github.io` — the GitHub Pages hostname.
- **Path:** `/sdg-local-impact/` — the repository's published website path.

## DNS lookup

I ran `nslookup amrit-magar.github.io` in Windows Command Prompt. The lookup returned these IPv4 addresses:

- `185.199.108.153`
- `185.199.109.153`
- `185.199.110.153`
- `185.199.111.153`

It also returned IPv6 addresses:

- `2606:50c0:8002::153`
- `2606:50c0:8000::153`
- `2606:50c0:8001::153`
- `2606:50c0:8003::153`

DNS translates a hostname into IP address information so a browser can locate the server hosting the website.

## Lighthouse audit

I ran Lighthouse 13.6.0 on the live website in mobile mode using a Moto G Power emulation and Slow 4G throttling.

| Category | Score |
|---|---:|
| Performance | 89 |
| Accessibility | 100 |
| Best Practices | 96 |
| SEO | 100 |

The audit reported that browser extensions and stored IndexedDB data may have affected the performance result. Lighthouse recommended rerunning the audit in an Incognito window or a Chrome profile without extensions. The performance metrics were: First Contentful Paint 1.7 s, Largest Contentful Paint 1.7 s, Total Blocking Time 400 ms, Cumulative Layout Shift 0, and Speed Index 1.7 s.

## Static versus dynamic

This project is a static website. GitHub Pages serves the HTML, CSS, JavaScript and JSON files. The browser runs the JavaScript and handles filtering and localStorage. There is no server-side application or database processing form submissions. Records added through the form are stored in the visitor's own browser and are not shared with other visitors.

## Evidence screenshots

Add screenshots from your own browser to the project before submission:
- Network tab showing the main page and `data.json` requests.
- Headers tab showing the three response headers listed above.
- The `nslookup` result in Command Prompt.
- Lighthouse results showing all four category scores.
