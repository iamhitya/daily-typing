import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="utf-8" />
        <meta name="google-site-verification" content="98UiNrsSGMMB09tJnkM-3svi1xjIyQk5UE-ATgKz-D0" />

        {/* pwa manifest */}
        <link rel="manifest" href="/assets/site.webmanifest" />

        {/* favicons */}
        <link rel="icon" type="image/svg+xml" href="/assets/icon.svg" />
        <link rel="shortcut icon" href="/assets/favicon.ico" />
        <link rel="apple-touch-icon" href="/assets/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/assets/icon-32x32.png" />
        <link rel="icon" type="image/png" sizes="48x48" href="/assets/icon-48x48.png" />

        {/* Critical Font CSS  */}
        <style
          data-id="critical"
          dangerouslySetInnerHTML={{
            __html: `
						@font-face {
							font-family: 'InputMono';
							font-style: normal;
							font-weight: 400;
							font-display: swap;
							src: url(/InputMono-Light.woff2) format('woff2');
						}

						body {
							font-family: 'InputMono', monospace;
						}
					`
          }}
        ></style>
      </Head>
      <body data-theme="0">
        <script
          dangerouslySetInnerHTML={{
            __html: `
						const theme = localStorage.getItem('theme');
						if (theme) {
							document.body.setAttribute('data-theme', theme);
						}
					`
          }}
        ></script>

        <Main />
      </body>
      <NextScript />
    </Html>
  )
}
