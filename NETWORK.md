# Network and Deployment Report

## Live website
Add the final GitHub Pages URL here after enabling Pages and confirming that the site loads over HTTPS.

## Browser network inspection
Open the published site in a browser, open Developer Tools, select the Network tab, enable Preserve log if needed, and reload the page.

Record the actual observations below. Do not guess or copy example values.

| Request | HTTP method | Status | Notes |
|---|---|---|---|
| Main page (index.html) | To be recorded | To be recorded | Take a screenshot of the request details. |
| data.json | To be recorded | To be recorded | Confirm the JSON response contains the expected records. |

## Response headers
Copy three response headers from the actual page or JSON request and explain their purpose:
1. **Header:** [paste exact header] — [explain what it means].
2. **Header:** [paste exact header] — [explain what it means].
3. **Header:** [paste exact header] — [explain what it means].

## Second load and caching
Reload the page and record whether the browser receives a 304 response or uses a cached response. The result depends on the server and browser cache, so report what the Network panel actually shows.

## URL anatomy
For the GitHub Pages address:
- **Scheme:** `https` — the secure web protocol.
- **Host:** [paste the hostname from the live URL].
- **Path:** [paste the repository path from the live URL].

## DNS lookup
Run `nslookup USERNAME.github.io` in Command Prompt, replacing USERNAME with the GitHub account name. Paste the actual output or add a screenshot. DNS translates the hostname into IP address information used to reach the service.

## Static versus dynamic
This project is a static website. GitHub Pages serves the HTML, CSS, JavaScript and JSON files. The browser runs the JavaScript and handles filtering and localStorage. There is no server-side application or database processing form submissions. Updates added through the form remain in the visitor's own browser.
