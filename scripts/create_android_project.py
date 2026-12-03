#!/usr/bin/env python3
"""Generates a complete Android (WebView) project in ./android-app from ./www"""
import json
import shutil
import sys
from pathlib import Path
from xml.sax.saxutils import escape

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "android-app"
SKIP = {".git", ".github", "android-app", "scripts", "node_modules"}


def find_web_root():
    for name in ("www", "WWW", "Www", "public", "docs", "web", "app"):
        if (ROOT / name / "index.html").exists():
            return ROOT / name
    if (ROOT / "index.html").exists():
        return ROOT
    for p in sorted(ROOT.rglob("index.html")):
        if not (set(p.relative_to(ROOT).parts) & SKIP):
            return p.parent
    return None


WWW = find_web_root()
if WWW is None:
    print("Repo files found:")
    for p in sorted(ROOT.rglob("*")):
        if not (set(p.relative_to(ROOT).parts) & SKIP):
            print("  ", p.relative_to(ROOT))
    sys.exit("ERROR: no index.html found anywhere in the repo. Commit your www/ folder.")
print("Using web root:", WWW)
PKG = "com.myapp.pwa"
PKG_DIR = PKG.replace(".", "/")

# ---------- app name from manifest.json ----------
app_name = "My App"
try:
    m = json.loads((WWW / "manifest.json").read_text(encoding="utf-8"))
    app_name = m.get("short_name") or m.get("name") or app_name
except Exception as e:
    print("manifest.json not read, using default name:", e)

# ---------- icon ----------
icon_path = None
for c in (WWW / "icon-512.png", ROOT / "icon-512.png"):
    if c.exists():
        icon_path = c
        break
if icon_path is None:
    for p in sorted(ROOT.rglob("icon-512.png")):
        if not (set(p.relative_to(ROOT).parts) & SKIP):
            icon_path = p
            break
if icon_path is None:
    sys.exit("ERROR: icon-512.png not found anywhere in the repo")
print("Using icon:", icon_path)

if OUT.exists():
    shutil.rmtree(OUT)


def w(rel, text):
    p = OUT / rel
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(text, encoding="utf-8")


# ---------- gradle files ----------
w("settings.gradle", """pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}
rootProject.name = "PwaApp"
include ':app'
""")

w("build.gradle", """plugins {
    id 'com.android.application' version '8.5.2' apply false
    id 'org.jetbrains.kotlin.android' version '1.9.24' apply false
}
""")

w("gradle.properties", """org.gradle.jvmargs=-Xmx2048m -Dfile.encoding=UTF-8
android.useAndroidX=true
android.nonTransitiveRClass=true
kotlin.code.style=official
""")

w("app/build.gradle", """plugins {
    id 'com.android.application'
    id 'org.jetbrains.kotlin.android'
}

android {
    namespace '__PKG__'
    compileSdk 34

    defaultConfig {
        applicationId '__PKG__'
        minSdk 24
        targetSdk 34
        versionCode 1
        versionName '1.0'
    }

    buildTypes {
        release {
            minifyEnabled false
        }
    }
    compileOptions {
        sourceCompatibility JavaVersion.VERSION_17
        targetCompatibility JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = '17'
    }
}

dependencies {
    implementation 'androidx.core:core-ktx:1.13.1'
    implementation 'androidx.appcompat:appcompat:1.7.0'
    implementation 'com.google.android.material:material:1.12.0'
    implementation 'androidx.webkit:webkit:1.11.0'
}
""".replace("__PKG__", PKG))

# ---------- manifest ----------
w("app/src/main/AndroidManifest.xml", """<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android">

    <uses-permission android:name="android.permission.INTERNET" />

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:label="@string/app_name"
        android:supportsRtl="true"
        android:theme="@style/AppTheme">

        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:configChanges="orientation|screenSize|screenLayout|smallestScreenSize|keyboardHidden|uiMode"
            android:windowSoftInputMode="adjustResize">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>
""")

# ---------- resources ----------
safe_name = escape(app_name).replace("'", "\\'")
w("app/src/main/res/values/strings.xml", """<resources>
    <string name="app_name">%s</string>
</resources>
""" % safe_name)

w("app/src/main/res/values/themes.xml", """<resources>
    <style name="AppTheme" parent="Theme.MaterialComponents.DayNight.NoActionBar">
        <item name="android:windowBackground">@drawable/splash_bg</item>
        <item name="android:statusBarColor">@android:color/transparent</item>
        <item name="android:navigationBarColor">@android:color/transparent</item>
        <item name="android:windowTranslucentStatus">true</item>
        <item name="android:windowLightStatusBar">true</item>
    </style>
</resources>
""")

# Android 12+ system splash screen: white background + logo
w("app/src/main/res/values-v31/themes.xml", """<resources>
    <style name="AppTheme" parent="Theme.MaterialComponents.DayNight.NoActionBar">
        <item name="android:windowBackground">@drawable/splash_bg</item>
        <item name="android:statusBarColor">@android:color/transparent</item>
        <item name="android:navigationBarColor">@android:color/transparent</item>
        <item name="android:windowTranslucentStatus">true</item>
        <item name="android:windowLightStatusBar">true</item>
        <item name="android:windowSplashScreenBackground">#FFFFFF</item>
        <item name="android:windowSplashScreenAnimatedIcon">@drawable/splash_logo</item>
    </style>
</resources>
""")

w("app/src/main/res/drawable/splash_bg.xml", """<?xml version="1.0" encoding="utf-8"?>
<layer-list xmlns:android="http://schemas.android.com/apk/res/android">
    <item>
        <shape android:shape="rectangle">
            <solid android:color="#FFFFFF" />
        </shape>
    </item>
    <item>
        <bitmap
            android:src="@drawable/splash_logo"
            android:gravity="center" />
    </item>
</layer-list>
""")

# ---------- icons (PIL) ----------
img = Image.open(icon_path).convert("RGBA")
for density, size in {"mdpi": 48, "hdpi": 72, "xhdpi": 96, "xxhdpi": 144, "xxxhdpi": 192}.items():
    d = OUT / "app/src/main/res" / f"mipmap-{density}"
    d.mkdir(parents=True, exist_ok=True)
    small = img.resize((size, size), Image.LANCZOS)
    small.save(d / "ic_launcher.png")
    small.save(d / "ic_launcher_round.png")

# splash logo: transparent 576 canvas, logo 360 centered (safe for Android 12 circle crop)
canvas = Image.new("RGBA", (576, 576), (0, 0, 0, 0))
logo = img.resize((360, 360), Image.LANCZOS)
canvas.paste(logo, (108, 108), logo)
nodpi = OUT / "app/src/main/res/drawable-nodpi"
nodpi.mkdir(parents=True, exist_ok=True)
canvas.save(nodpi / "splash_logo.png")

# ---------- MainActivity.kt ----------
kotlin = r"""package __PKG__

import android.annotation.SuppressLint
import android.content.Intent
import android.content.res.Configuration
import android.graphics.Color
import android.os.Build
import android.os.Bundle
import android.view.WindowManager
import android.webkit.JavascriptInterface
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.OnBackPressedCallback
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.webkit.WebViewAssetLoader

class MainActivity : AppCompatActivity() {

    companion object {
        private const val HOST = "appassets.androidplatform.net"
        private const val START_URL = "https://$HOST/assets/www/index.html"
    }

    private lateinit var webView: WebView
    private lateinit var controller: WindowInsetsControllerCompat
    private var topDp = 0f
    private var bottomDp = 0f

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // Edge-to-edge + transparent system bars
        WindowCompat.setDecorFitsSystemWindows(window, false)
        window.statusBarColor = Color.TRANSPARENT
        window.navigationBarColor = Color.TRANSPARENT
        if (Build.VERSION.SDK_INT >= 28) {
            val lp = window.attributes
            lp.layoutInDisplayCutoutMode =
                WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES
            window.attributes = lp
        }
        if (Build.VERSION.SDK_INT >= 29) {
            window.isNavigationBarContrastEnforced = false
        }
        controller = WindowInsetsControllerCompat(window, window.decorView)
        applyBarIcons(!isNight())

        val assetLoader = WebViewAssetLoader.Builder()
            .setDomain(HOST)
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()

        webView = WebView(this)
        webView.setBackgroundColor(Color.TRANSPARENT) // splash stays visible until page paints
        webView.overScrollMode = WebView.OVER_SCROLL_NEVER
        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            allowFileAccess = false
            allowContentAccess = false
            mediaPlaybackRequiresUserGesture = false
        }
        webView.addJavascriptInterface(Bridge(), "AndroidBridge")
        webView.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(
                view: WebView, request: WebResourceRequest
            ): WebResourceResponse? = assetLoader.shouldInterceptRequest(request.url)

            override fun shouldOverrideUrlLoading(
                view: WebView, request: WebResourceRequest
            ): Boolean {
                if (request.url.host == HOST) return false
                try {
                    startActivity(Intent(Intent.ACTION_VIEW, request.url))
                } catch (_: Exception) {
                }
                return true
            }

            override fun onPageStarted(view: WebView, url: String?, favicon: android.graphics.Bitmap?) {
                super.onPageStarted(view, url, favicon)
                injectInsets()
            }

            override fun onPageFinished(view: WebView, url: String?) {
                super.onPageFinished(view, url)
                injectInsets()
            }
        }

        setContentView(webView)

        ViewCompat.setOnApplyWindowInsetsListener(webView) { _, insets ->
            val bars = insets.getInsets(
                WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout()
            )
            val density = resources.displayMetrics.density
            topDp = bars.top / density
            bottomDp = bars.bottom / density
            injectInsets()
            insets
        }

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (webView.canGoBack()) webView.goBack() else finish()
            }
        })

        if (savedInstanceState == null) webView.loadUrl(START_URL)
    }

    /** Gives the page the real inset sizes as CSS variables (fallback for env()). */
    private fun injectInsets() {
        if (!::webView.isInitialized) return
        val js = "document.documentElement.style.setProperty('--sat','${topDp}px');" +
            "document.documentElement.style.setProperty('--sab','${bottomDp}px');"
        webView.evaluateJavascript(js, null)
    }

    private fun isNight(): Boolean =
        (resources.configuration.uiMode and Configuration.UI_MODE_NIGHT_MASK) ==
            Configuration.UI_MODE_NIGHT_YES

    private fun applyBarIcons(lightBackground: Boolean) {
        controller.isAppearanceLightStatusBars = lightBackground
        controller.isAppearanceLightNavigationBars = lightBackground
    }

    override fun onConfigurationChanged(newConfig: Configuration) {
        super.onConfigurationChanged(newConfig)
        applyBarIcons(!isNight())
    }

    /** Optional: call AndroidBridge.setDarkTheme(true/false) from script.js when your theme changes. */
    inner class Bridge {
        @JavascriptInterface
        fun setDarkTheme(dark: Boolean) {
            runOnUiThread { applyBarIcons(!dark) }
        }
    }

    override fun onDestroy() {
        if (::webView.isInitialized) webView.destroy()
        super.onDestroy()
    }
}
""".replace("__PKG__", PKG)
w(f"app/src/main/java/{PKG_DIR}/MainActivity.kt", kotlin)

# ---------- copy web app into assets ----------
shutil.copytree(
    WWW,
    OUT / "app/src/main/assets/www",
    ignore=shutil.ignore_patterns(".git", ".github", "android-app", "scripts", "node_modules", "README*"),
)

print("Android project generated in", OUT)
