import type { NextPage } from 'next'
import styles from '../styles/index.module.scss'
import { Words } from '../components/Words'
import { KeyStats } from '../components/Keyboard'
import { useAppState } from '../lib/state'
import Head from 'next/head'
import { Nav } from '../components/Nav'
import { Loader } from '../components/Loader'
import { DynamicIsland } from '../components/DynamicIsland'
import { useData } from '../hooks/useData'
import { useKeys } from '../hooks/useKeys'
import { useTypingStarted } from '../hooks/useTyping'
import { useLocalStorage } from '../lib/localStorage'
import { useState } from 'react'

const AppHead = (
  <Head>
    <title>DailyTyping - Free Online Typing Speed Test & Practice</title>
    <meta name="theme-color" content="#0a0b1e" />
    <meta
      name="description"
      content="DailyTyping - Improve your typing speed and accuracy with free online typing practice. Practice typing in English, Spanish, French, German, and programming languages. Real-time WPM tracking and detailed analytics."
    />
    <meta
      name="keywords"
      content="online typing test, typing test, typing practice, improve typing speed, WPM test, typing speed test, keyboard practice, multilingual typing, programming typing practice, free typing app, typing game, touch typing, typing tutor, keyboard typing, free typing practice, typing challenge"
    />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />

    {/* Open Graph Tags */}
    <meta property="og:type" content="website" />
    <meta property="og:title" content="DailyTyping - Free Online Typing Speed Test & Practice" />
    <meta
      property="og:description"
      content="Practice typing in multiple languages and programming syntax. Track your WPM, accuracy, and improve your typing skills with real-time analytics."
    />
    <meta property="og:url" content="https://daily-typing.vercel.app/" />
    <meta property="og:site_name" content="DailyTyping" />
    <meta property="og:image" content="https://daily-typing.vercel.app/assets/og-image.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />

    {/* Twitter Card Tags */}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="DailyTyping - Free Online Typing Speed Test & Practice" />
    <meta
      name="twitter:description"
      content="Improve your typing speed with DailyTyping. Practice in English, Spanish, French, German, and programming languages."
    />
    <meta name="twitter:image" content="https://daily-typing.vercel.app/assets/og-image.png" />

    {/* Additional Meta Tags */}
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
    <meta name="apple-mobile-web-app-title" content="DailyTyping" />
    <link rel="canonical" href="https://daily-typing.vercel.app/" />

    {/* Structured Data (JSON-LD) */}
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          'name': 'DailyTyping',
          'description': 'Free online typing practice and speed test application with multilingual support',
          'url': 'https://daily-typing.vercel.app/',
          'applicationCategory': 'EducationalApplication',
          'offers': {
            '@type': 'Offer',
            'price': '0',
            'priceCurrency': 'USD',
            'availability': 'https://schema.org/InStock'
          },
          'features': [
            'Typing Speed Test (WPM)',
            'Accuracy Tracking',
            'Multilingual Practice (EN, ES, FR, DE)',
            'Programming Language Practice',
            'Real-time Statistics',
            'Custom Text Upload',
            'Multiple Themes',
            'Sound Customization',
            'PWA Support'
          ],
          'creator': {
            '@type': 'Person',
            'name': 'DailyTyping Team'
          }
        })
      }}
    />
  </Head>
)

const Home: NextPage = () => {
  const [state, dispatch] = useAppState()
  const [hasStarted, setHasStarted] = useState(false)

  const currentWord = state.words[state.progress.wordIndex]
  const targetKey = currentWord ? currentWord[state.progress.charIndex] : ''

  // ignore typing when dynamic island is expanded
  const shouldIgnoreTyping = state.showThemes || state.showDataSelector || !hasStarted

  useData(state.dataName, dispatch)
  useKeys(targetKey, dispatch, state.soundEnabled, state.soundPack, shouldIgnoreTyping)
  useTypingStarted(state.typingStarted)
  useLocalStorage(state)

  if (!hasStarted) {
    return (
      <div className={styles.container}>
        {AppHead}
        <Nav />
        <div className={styles.landing}>
          <h1 className={styles.title}>DailyTyping</h1>
          <p className={styles.subtitle}>Build strong typing habits daily.</p>
          <button className={styles.startBtn} onClick={() => setHasStarted(true)}>
            Start Typing
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      {AppHead}
      <DynamicIsland state={state} dispatch={dispatch} />

      {/* if there is data to show and no other data is being fetched */}
      {state.data.length && !state.fetchingData ? (
        <>
          <Words
            words={state.words}
            progress={state.progress}
            errorLocations={state.errorLocations}
          />
        </>
      ) : (
        <Loader />
      )}

      <KeyStats keyStats={state.keyStats} />

      <div className={styles.tips}>
        <kbd>enter</kbd> to reset / change
      </div>

      <Nav />
    </div>
  )
}

export default Home
