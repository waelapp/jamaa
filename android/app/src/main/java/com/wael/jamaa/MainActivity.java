// تطبيق جمعة للتلفزيون — © 2026 WAEL
// الانترو والصور داخل التطبيق، وصفحات اللعبة من المستودع (تتحدث تلقائياً).
package com.wael.jamaa;

import android.app.Activity;
import android.app.AlertDialog;
import android.app.PendingIntent;
import android.content.Intent;
import android.content.pm.PackageInstaller;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.provider.Settings;
import android.view.Gravity;
import android.view.KeyEvent;
import android.view.View;
import android.view.WindowManager;
import android.view.animation.DecelerateInterpolator;
import android.view.animation.OvershootInterpolator;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebChromeClient;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.HashMap;
import java.util.Map;

public class MainActivity extends Activity {
    static final String HOME = "https://waelapp.github.io/jamaa/";
    static final String RELEASES = "https://api.github.com/repos/waelapp/jamaa/releases/latest";
    static final Map<String, String> LOCAL = new HashMap<>();   // ملفات تنقرأ من داخل التطبيق بدل النت
    static {
        LOCAL.put("art.js", "application/javascript");
        LOCAL.put("mark.webp", "image/webp");
        LOCAL.put("word.webp", "image/webp");
        LOCAL.put("logo.webp", "image/webp");
        LOCAL.put("icon-192.png", "image/png");
    }

    final Handler ui = new Handler(Looper.getMainLooper());
    FrameLayout root;
    WebView web;
    View intro, offline;
    boolean pageReady = false, introMinDone = false, introGone = false;
    int versionCode = 1;
    String versionName = "1";
    JSONObject pendingUpdate;   // آخر تحديث لقيناه
    AlertDialog progress;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        try {
            android.content.pm.PackageInfo pi = getPackageManager().getPackageInfo(getPackageName(), 0);
            versionCode = pi.versionCode;
            versionName = pi.versionName;
        } catch (Exception ignored) { }

        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON | WindowManager.LayoutParams.FLAG_FULLSCREEN);
        root = new FrameLayout(this);
        root.setBackgroundColor(0xFF0D0A1D);

        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        s.setUserAgentString(s.getUserAgentString() + " JamaaApp/" + versionCode);
        web.setBackgroundColor(0xFF0D0A1D);
        web.setFocusable(true);
        web.setFocusableInTouchMode(true);
        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                String u = req.getUrl().toString();
                if (u.startsWith(HOME)) {
                    String name = u.substring(HOME.length());
                    int q = name.indexOf('?');
                    if (q >= 0) name = name.substring(0, q);
                    String mime = LOCAL.get(name);
                    if (mime != null) {
                        try {
                            WebResourceResponse r = new WebResourceResponse(mime, "utf-8", getAssets().open("web/" + name));
                            Map<String, String> h = new HashMap<>();
                            h.put("Access-Control-Allow-Origin", "*");
                            h.put("Cache-Control", "no-cache");
                            r.setResponseHeaders(h);
                            return r;
                        } catch (Exception ignored) { }
                    }
                }
                return null;
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                String host = req.getUrl().getHost();
                return host == null || !host.endsWith("github.io");   // ما نطلع من اللعبة لمواقع ثانية
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                if (offline == null) { pageReady = true; maybeHideIntro(); }
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest req, WebResourceError err) {
                if (req.isForMainFrame()) showOffline();
            }
        });
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));

        intro = buildIntro();
        root.addView(intro, new FrameLayout.LayoutParams(-1, -1));
        setContentView(root);
        hideSystemUi();

        web.loadUrl(HOME);
        ui.postDelayed(() -> { introMinDone = true; maybeHideIntro(); }, 2600);
        ui.postDelayed(() -> { pageReady = true; introMinDone = true; maybeHideIntro(); }, 9000);   // لا يبقى الانترو أكثر من كذا
        ui.postDelayed(() -> checkUpdate(false), 5000);
    }

    // ------------------------------------------------------------------ الانترو (داخل التطبيق)
    View buildIntro() {
        FrameLayout f = new FrameLayout(this);
        GradientDrawable bg = new GradientDrawable();
        bg.setGradientType(GradientDrawable.RADIAL_GRADIENT);
        bg.setColors(new int[]{0xFF2A1F6B, 0xFF0D0A1D});
        bg.setGradientRadius(dp(520));
        f.setBackground(bg);

        LinearLayout col = new LinearLayout(this);
        col.setOrientation(LinearLayout.VERTICAL);
        col.setGravity(Gravity.CENTER_HORIZONTAL);

        ImageView mark = new ImageView(this);
        mark.setImageBitmap(asset("web/mark.webp"));
        mark.setAdjustViewBounds(true);
        col.addView(mark, new LinearLayout.LayoutParams(dp(230), -2));

        ImageView word = new ImageView(this);
        word.setImageBitmap(asset("web/word.webp"));
        word.setAdjustViewBounds(true);
        LinearLayout.LayoutParams wl = new LinearLayout.LayoutParams(dp(190), -2);
        wl.topMargin = dp(10);
        col.addView(word, wl);

        View bar = new View(this);
        GradientDrawable bd = new GradientDrawable(GradientDrawable.Orientation.LEFT_RIGHT, new int[]{0xFFFF6B6B, 0xFFFFC94D, 0xFF2EC4B6, 0xFF7B61FF});
        bd.setCornerRadius(dp(4));
        bar.setBackground(bd);
        LinearLayout.LayoutParams bl = new LinearLayout.LayoutParams(dp(210), dp(5));
        bl.topMargin = dp(22);
        col.addView(bar, bl);

        TextView by = new TextView(this);
        by.setText("© 2026 WAEL");
        by.setTextColor(0xFFA79FD0);
        by.setTextSize(13);
        by.setLetterSpacing(0.15f);
        LinearLayout.LayoutParams yl = new LinearLayout.LayoutParams(-2, -2);
        yl.topMargin = dp(14);
        col.addView(by, yl);

        f.addView(col, new FrameLayout.LayoutParams(-2, -2, Gravity.CENTER));

        // الحركة
        mark.setScaleX(0.6f); mark.setScaleY(0.6f); mark.setAlpha(0f);
        mark.animate().scaleX(1).scaleY(1).alpha(1).setStartDelay(150).setDuration(800).setInterpolator(new OvershootInterpolator(1.6f)).start();
        word.setTranslationY(dp(30)); word.setAlpha(0f);
        word.animate().translationY(0).alpha(1).setStartDelay(700).setDuration(600).setInterpolator(new DecelerateInterpolator()).start();
        bar.setScaleX(0f); bar.setPivotX(dp(210));
        bar.animate().scaleX(1).setStartDelay(1100).setDuration(600).setInterpolator(new DecelerateInterpolator()).start();
        by.setAlpha(0f);
        by.animate().alpha(1).setStartDelay(1450).setDuration(500).start();
        return f;
    }

    void maybeHideIntro() {
        if (introGone || !pageReady || !introMinDone) return;
        introGone = true;
        intro.animate().alpha(0).setDuration(450).withEndAction(() -> {
            intro.setVisibility(View.GONE);
            web.requestFocus();
        }).start();
    }

    // ------------------------------------------------------------------ بدون نت
    void showOffline() {
        if (offline != null) return;
        pageReady = true; introMinDone = true; maybeHideIntro();
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setGravity(Gravity.CENTER);
        box.setBackgroundColor(0xFF0D0A1D);
        TextView t = new TextView(this);
        t.setText("📡 لا يوجد اتصال بالإنترنت");
        t.setTextColor(Color.WHITE);
        t.setTextSize(30);
        t.setTypeface(Typeface.DEFAULT_BOLD);
        box.addView(t);
        TextView t2 = new TextView(this);
        t2.setText("تأكد من الشبكة ثم اضغط إعادة المحاولة");
        t2.setTextColor(0xFFA79FD0);
        t2.setTextSize(18);
        t2.setPadding(0, dp(10), 0, dp(24));
        box.addView(t2);
        Button retry = new Button(this);
        retry.setText("🔄 إعادة المحاولة");
        retry.setTextSize(20);
        retry.setOnClickListener(v -> {
            root.removeView(offline);
            offline = null;
            web.reload();
            web.requestFocus();
        });
        box.addView(retry);
        offline = box;
        root.addView(box, new FrameLayout.LayoutParams(-1, -1));
        retry.requestFocus();
    }

    // ------------------------------------------------------------------ أزرار الريموت
    @Override
    public boolean onKeyDown(int keyCode, KeyEvent e) {
        if (keyCode == KeyEvent.KEYCODE_BACK) { e.startTracking(); return true; }
        if (!introGone && intro != null) {   // أي زر يتخطى الانترو
            pageReady = true; introMinDone = true; maybeHideIntro();
            return true;
        }
        return super.onKeyDown(keyCode, e);
    }

    @Override
    public boolean onKeyLongPress(int keyCode, KeyEvent e) {
        if (keyCode == KeyEvent.KEYCODE_BACK) { showMenu(); return true; }
        return super.onKeyLongPress(keyCode, e);
    }

    @Override
    public boolean onKeyUp(int keyCode, KeyEvent e) {
        if (keyCode == KeyEvent.KEYCODE_BACK) {
            if (e.isTracking() && !e.isCanceled()) handleBack();
            return true;
        }
        if (keyCode == KeyEvent.KEYCODE_MENU || keyCode == KeyEvent.KEYCODE_SETTINGS || keyCode == KeyEvent.KEYCODE_INFO) {
            showMenu();
            return true;
        }
        return super.onKeyUp(keyCode, e);
    }

    void handleBack() {
        if (offline != null) { confirmExit(); return; }
        web.evaluateJavascript("(window.tvBack ? tvBack() : false)", v -> {
            if (!"true".equals(v)) confirmExit();
        });
    }

    void confirmExit() {
        new AlertDialog.Builder(this)
                .setTitle("الخروج من جمعة")
                .setMessage("تبغى تطلع من اللعبة؟")
                .setPositiveButton("خروج", (d, w) -> finish())
                .setNegativeButton("لا", null)
                .show();
    }

    // قائمة مخفية: ضغطة طويلة على زر الرجوع، أو زر القائمة/الإعدادات
    void showMenu() {
        String[] items = {"🔄 إعادة تحميل اللعبة", "🧹 مسح الذاكرة المؤقتة وإعادة التحميل", "⬆️ البحث عن تحديث للتطبيق", "ℹ️ الإصدار " + versionName, "🚪 خروج"};
        new AlertDialog.Builder(this)
                .setTitle("جمعة — الإعدادات")
                .setItems(items, (d, i) -> {
                    if (i == 0) web.reload();
                    else if (i == 1) { web.clearCache(true); web.reload(); Toast.makeText(this, "تم مسح الذاكرة المؤقتة", Toast.LENGTH_SHORT).show(); }
                    else if (i == 2) checkUpdate(true);
                    else if (i == 4) finish();
                })
                .show();
    }

    // ------------------------------------------------------------------ التحديث التلقائي
    void checkUpdate(boolean manual) {
        if (manual) Toast.makeText(this, "جاري البحث عن تحديث…", Toast.LENGTH_SHORT).show();
        new Thread(() -> {
            try {
                JSONObject rel = new JSONObject(new String(get(RELEASES), "UTF-8"));
                int latest = Integer.parseInt(rel.optString("tag_name", "v0").replaceAll("[^0-9]", "0"));
                String apk = null;
                JSONArray assets = rel.optJSONArray("assets");
                for (int i = 0; assets != null && i < assets.length(); i++) {
                    JSONObject a = assets.getJSONObject(i);
                    if (a.optString("name").endsWith(".apk")) { apk = a.optString("browser_download_url"); break; }
                }
                final String url = apk;
                final int lv = latest;
                final String notes = rel.optString("body", "");
                ui.post(() -> {
                    if (url != null && lv > versionCode) offerUpdate(lv, url, notes);
                    else if (manual) Toast.makeText(this, "✅ عندك آخر نسخة (" + versionName + ")", Toast.LENGTH_LONG).show();
                });
            } catch (Exception ex) {
                if (manual) ui.post(() -> Toast.makeText(this, "تعذّر البحث عن تحديث", Toast.LENGTH_LONG).show());
            }
        }).start();
    }

    void offerUpdate(int v, String url, String notes) {
        new AlertDialog.Builder(this)
                .setTitle("⬆️ تحديث جديد متوفر")
                .setMessage("نسخة جديدة من جمعة (" + v + ") جاهزة." + (notes.isEmpty() ? "" : "\n\n" + notes))
                .setPositiveButton("تحديث الآن", (d, w) -> startUpdate(url))
                .setNegativeButton("لاحقاً", null)
                .show();
    }

    void startUpdate(String url) {
        if (Build.VERSION.SDK_INT >= 26 && !getPackageManager().canRequestPackageInstalls()) {
            try { pendingUpdate = new JSONObject().put("url", url); } catch (Exception ignored) { }
            new AlertDialog.Builder(this)
                    .setTitle("مطلوب إذن التثبيت")
                    .setMessage("اسمح لجمعة بتثبيت التحديثات من الشاشة الجاية، ثم ارجع واضغط «تحديث الآن» مرة ثانية.")
                    .setPositiveButton("فتح الإعدادات", (d, w) -> {
                        try {
                            startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + getPackageName())));
                        } catch (Exception ex) {
                            startActivity(new Intent(Settings.ACTION_SECURITY_SETTINGS));
                        }
                    })
                    .setNegativeButton("إلغاء", null)
                    .show();
            return;
        }
        progress = new AlertDialog.Builder(this).setTitle("جاري تنزيل التحديث…").setMessage("0%").setCancelable(false).show();
        new Thread(() -> {
            try {
                HttpURLConnection c = open(url);
                long len = c.getContentLength();
                PackageInstaller pi = getPackageManager().getPackageInstaller();
                PackageInstaller.SessionParams sp = new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
                int id = pi.createSession(sp);
                PackageInstaller.Session session = pi.openSession(id);
                try (InputStream in = c.getInputStream(); OutputStream out = session.openWrite("jamaa.apk", 0, len > 0 ? len : -1)) {
                    byte[] buf = new byte[64 * 1024];
                    long done = 0; int n, last = -1;
                    while ((n = in.read(buf)) > 0) {
                        out.write(buf, 0, n);
                        done += n;
                        if (len > 0) {
                            int p = (int) (done * 100 / len);
                            if (p != last) { last = p; final int pp = p; ui.post(() -> { if (progress != null) progress.setMessage(pp + "%"); }); }
                        }
                    }
                    session.fsync(out);
                }
                Intent i = new Intent(this, InstallReceiver.class);
                int flags = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0);
                PendingIntent pin = PendingIntent.getBroadcast(this, id, i, flags);
                session.commit(pin.getIntentSender());
                session.close();
                ui.post(() -> { if (progress != null) { progress.dismiss(); progress = null; } });
            } catch (Exception ex) {
                ui.post(() -> {
                    if (progress != null) { progress.dismiss(); progress = null; }
                    Toast.makeText(this, "تعذّر تنزيل التحديث: " + ex.getMessage(), Toast.LENGTH_LONG).show();
                });
            }
        }).start();
    }

    @Override
    protected void onResume() {
        super.onResume();
        hideSystemUi();
        // رجع من شاشة إذن التثبيت؟ نكمل التحديث
        if (pendingUpdate != null && Build.VERSION.SDK_INT >= 26 && getPackageManager().canRequestPackageInstalls() && progress == null) {
            String url = pendingUpdate.optString("url");
            pendingUpdate = null;
            startUpdate(url);
        }
    }

    // ------------------------------------------------------------------ أدوات
    HttpURLConnection open(String url) throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setRequestProperty("User-Agent", "JamaaApp/" + versionCode);
        c.setRequestProperty("Accept", "application/vnd.github+json, */*");
        c.setConnectTimeout(15000);
        c.setReadTimeout(30000);
        c.setInstanceFollowRedirects(true);
        int code = c.getResponseCode();
        int hops = 0;
        while ((code == 301 || code == 302 || code == 303 || code == 307 || code == 308) && hops++ < 5) {
            String loc = c.getHeaderField("Location");
            c.disconnect();
            c = (HttpURLConnection) new URL(new URL(url), loc).openConnection();
            c.setRequestProperty("User-Agent", "JamaaApp/" + versionCode);
            c.setConnectTimeout(15000);
            c.setReadTimeout(30000);
            code = c.getResponseCode();
        }
        if (code != 200) throw new Exception("HTTP " + code);
        return c;
    }

    byte[] get(String url) throws Exception {
        HttpURLConnection c = open(url);
        try (InputStream in = c.getInputStream()) {
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            byte[] b = new byte[16 * 1024];
            int n;
            while ((n = in.read(b)) > 0) o.write(b, 0, n);
            return o.toByteArray();
        }
    }

    Bitmap asset(String path) {
        try (InputStream in = getAssets().open(path)) { return BitmapFactory.decodeStream(in); } catch (Exception e) { return null; }
    }

    int dp(int v) { return Math.round(v * getResources().getDisplayMetrics().density); }

    void hideSystemUi() {
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }

    @Override
    protected void onDestroy() {
        if (web != null) web.destroy();
        super.onDestroy();
    }
}
