# rdx25

`rdx25` is a command-line client generated from an OpenAPI description. Its `api/` modules are request builders, not an Effect `HttpApi` definition.

## Usage

```sh
rdx25 --help
rdx25 <command> --help
```

Every command's `--help` shows its flags, request body fields, credentials and responses.

Write a flag value that starts with `-` as `--flag=-value`: `--flag -value` is a usage error (exit 2), and help and version have no `-h` or `-v` short form.

These flag names belong to the CLI, so no flag of the description may claim them: `accept`, `allow-credentials-for-base-url`, `base-url`, `body`, `body-file`, `completions`, `content-type`, `describe`, `dry-run`, `error-format`, `follow`, `force`, `h`, `help`, `idle-timeout`, `log-level`, `max-record-bytes`, `no-allow-credentials-for-base-url`, `no-describe`, `no-dry-run`, `no-follow`, `no-force`, `no-help`, `no-raw`, `no-retry-unsafe`, `no-verbose`, `no-version`, `output`, `raw`, `retries`, `retry-unsafe`, `server`, `server-variable`, `timeout`, `v`, `verbose`, `version`. Each credential's `<scheme>-file` flag is reserved as well. These command names belong to the CLI, so no command or group may claim them: `completions`, `help`, `version`. Flags and commands are separate: a command may share a flag's name.

## How a command runs

A command's flags are parsed by its module in `cli/<group>.ts`, which hands the input to the request builder in `api/<group>.ts`. The built request goes to `runtime/output.ts`, whose `Output.send` sends it through the client policy of `runtime/client.ts` (credentials, redirects, retries and timeouts) to the HTTP client `bin.ts` provides, then writes the response.

## Settings

Precedence: flag > environment variable > author default > built-in default. A setting takes the first value found in that order; the author default is the one this package was generated with. Timeouts are in seconds.

| Flag             | Environment          | Author default (config key) | Built-in default |
| ---------------- | -------------------- | --------------------------- | ---------------- |
| `--base-url`     | `RDX25_BASE_URL`     | `servers.accepted`          | none             |
| `--timeout`      | `RDX25_TIMEOUT`      | none                        | none             |
| `--retries`      | none                 | none                        | `0`              |
| `--idle-timeout` | `RDX25_IDLE_TIMEOUT` | none                        | none             |
| `--error-format` | `RDX25_ERROR_FORMAT` | none                        | `text`           |

Between `RDX25_BASE_URL` and the accepted server, `--server <name|index>` chooses one of the description's servers. With no base URL from any of them, a command fails with exit code 2 and names `--base-url`.

An error raised while the command line is parsed comes before any flag is read, so only `RDX25_ERROR_FORMAT` sets its format. Every later error follows `--error-format`, then `RDX25_ERROR_FORMAT`.

## Credentials

The API declares no credentials this CLI reads.

## Retries

A request is retried when the connection, the DNS lookup or the wait for headers fails, or when the server answers 408, 429, 500, 502, 503 or 504. A TLS failure is not retried. Without `--retry-unsafe`, only `GET`, `HEAD`, `OPTIONS`, `TRACE`, `PUT`, `DELETE` and `QUERY` are retried, and other methods only when the request carries an `Idempotency-Key` header. A body read from stdin is never retried, because it cannot be sent twice.

Nothing is retried unless the command line asks: `--retries <n>` lets a run retry up to `n` times in all, and no environment variable or default stands in for it. Waits grow exponentially with jitter, and each retry writes a note to stderr.

A streamed response whose error event says retrying is safe is retried the same way, whatever the method, because the server reports that the request took no effect; it counts against the same `--retries`.

A `Retry-After` header is honored up to the effective `--timeout`. When the server asks for a longer wait, the CLI does not wait: it stops retrying, and the error reports the server's value. Without a timeout, or with `--timeout 0`, nothing caps the wait.

## Timeouts

`--timeout <seconds>` (`RDX25_TIMEOUT`) bounds each attempt's wait for the response headers, its redirects included, and a timeout exits with code 4. Without either, or with `0`, an attempt waits as long as its server takes.

`--idle-timeout <seconds>` (`RDX25_IDLE_TIMEOUT`) bounds the wait for each next chunk of a response body, streamed or not, and a body that stalls longer exits with code 5. Without either, a body waits as long as its server takes: a followed stream lives on the server's heartbeats.

## Output

stdout carries only the response body, the request `--dry-run` prints, or the `--describe` JSON. Errors, notices, retry notes and `--verbose` lines go to stderr.

A response body is written to stdout as it arrives, or to a file with `--output <path>`, which `--force` lets replace an existing file. A binary body is not written to a terminal unless `--output -` asks for it.

A sequential response (Server-Sent Events, NDJSON, JSON Lines or JSON text sequences) is written one JSON value per line, each line as soon as its item arrives. Numbers keep their digits. `--raw` writes the bytes as received instead. `--max-record-bytes <n>` bounds one item; a larger item, or a stream that ends inside an item, exits with code 5.

A Server-Sent Events stream whose description names its events prints each event as `{"data":...,"event":...}`, data the description says is JSON as that JSON. When the stream names a ready event the command stops after it, and `--follow` keeps reading the live changes after it until the stream ends or the command is interrupted (exit code 130). A stream's end event ends the command; its error event is printed and then exits with code 1, retried as a fresh call under `--retries` only when the event says that is safe. A stream that names such events and ends before one of them exits with code 5.

`--dry-run` prints the request to stdout with every credential replaced and sends nothing. `--verbose` prints each attempt's and each redirect hop's request and response lines and headers to stderr, redacted and without bodies.

`--error-format json` writes each error to stderr as one JSON object, `{"error":{...}}`. The inner object always has `kind` and `message`, and has `operation`, `status`, `matched`, `body`, `retryAfter` and `requestId` only when they have a value. `retryAfter` is the server's `Retry-After` in seconds when retrying stopped at the `--timeout` cap.

## Proxies

Requests to loopback hosts (`127.0.0.0/8`, `::1`, `localhost` and names under `.localhost`) always go direct, never through a proxy, whatever `no_proxy` or any proxy variable says, so a request to a local server, credentials included, never passes through a proxy. On macOS only `127.0.0.1` answers on the loopback interface, so another `127.x` address that a proxy used to reach now times out.

Every other request is routed by the platform's proxy variables, which carry no package prefix. An `http:` URL uses `http_proxy`, else `HTTP_PROXY`. An `https:` URL uses `https_proxy`, else `HTTPS_PROXY`, else the `http:` proxy. The lowercase name wins when both are set. `ALL_PROXY` and `all_proxy` are not read. A proxy URL may be `http:`, `https:` or `socks5:`.

`no_proxy`, else `NO_PROXY`, exempts the hosts it lists, separated by commas or whitespace: a name exempts itself and every name under it, `*.name` exempts only the names under it, `*` exempts every host, and `host:port` or `[ipv6]:port` exempts that port alone. CIDR ranges are not read.

Every redirect hop is routed afresh from its own URL. The userinfo of a proxy URL goes only to the proxy, never to the API. Over plain `http:` the proxy receives the whole request, credentials included; over `https:` it sees only the host and port. A `mutualTLS` client certificate is presented to the API host through the tunnel, never to the proxy. The CLI has no proxy flag.

## Exit codes

- `0`: success, including `--help`, `--version`, `--describe` and `--dry-run`.
- `1`: the API answered with an error status.
- `2`: usage: an unknown command or flag, or a value the command refuses.
- `3`: authentication: no configured credential fits, or the server answered 401 or 403.
- `4`: transport: DNS, connect, TLS, timeout, or a refused redirect.
- `5`: response or output handling failed.
- `70`: internal defect.
- `130`: interrupted.

## Refusals

Nothing in the description was refused.
