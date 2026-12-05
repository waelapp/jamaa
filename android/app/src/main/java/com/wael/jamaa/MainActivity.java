// تطبيق جمعة للتلفزيون — © 2026 WAEL
// الانترو والصور داخل التطبيق، وصفحات اللعبة من المستودع (تتحدث تلقائياً).
package com.wael.jamaa;

import android.app.Activity;
import android.app.AlertDialog;
import android.app.Dialog;
import android.content.res.ColorStateList;
import android.graphics.drawable.ColorDrawable;
import android.graphics.drawable.StateListDrawable;
import android.app.PendingIntent;
import android.content.Intent;
import android.content.pm.PackageInstaller;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.Shader;
import android.graphics.drawable.BitmapDrawable;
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
import android.webkit.JavascriptInterface;
import java.io.BufferedReader;
import java.io.InputStreamReader;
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
    static final String HOME = "https://jamaaplay.com/tv";   // اللعبة (الصفحة الرئيسية صارت تعريفية)
    static final String[] BASES = {"https://jamaaplay.com/", "https://www.jamaaplay.com/", "https://waelapp.github.io/jamaa/"};
    static final String RELEASES = "https://api.github.com/repos/waelapp/jamaa/releases/latest";
    static final boolean BUNDLE = BuildConfig.BUNDLE;   // 🧪 النسخة التجريبية: صفحة اللعبة مدموجة داخل التطبيق وتتحدث لحالها
    static final String APPJSON = BUNDLE ? "https://jamaaplay.com/app-beta.json" : "https://jamaaplay.com/app.json";   // رقم آخر نسخة ورابطها من دومين جمعة (ما يعتمد على GitHub)
    static final Map<String, String> LOCAL = new HashMap<>();   // ملفات تنقرأ من داخل التطبيق بدل النت
    static {
        LOCAL.put("art.js", "application/javascript");
        LOCAL.put("mark.webp", "image/webp");
        LOCAL.put("word.webp", "image/webp");
        LOCAL.put("logo.webp", "image/webp");
        LOCAL.put("icon-192.png", "image/png");
        LOCAL.put("jamaaplay.webp", "image/webp");
    }

    static final Map<String, String[]> EXT = new HashMap<>();   // مكتبات وخطوط مدموجة في التطبيق (url → [ملف, نوع])

    final Handler ui = new Handler(Looper.getMainLooper());
    FrameLayout root;
    WebView web;
    View intro, offline;
    boolean pageReady = false, introMinDone = false, introGone = false;
    int versionCode = 1;
    String versionName = "1";
    JSONObject pendingUpdate;   // آخر تحديث لقيناه
    volatile boolean webUpdates = false;   // الصفحة تعرض نافذة التحديث بنفسها

    // جسر بين اللعبة والتطبيق: اللعبة تكتشف التحديث وتطلب تثبيته بدون الخروج من التطبيق
    class Bridge {
        @JavascriptInterface public int version() { webUpdates = true; return versionCode; }
        // حفظ بيانات الجهاز (الرخصة والإعدادات) داخل التطبيق عشان ما تضيع لو تغيّر رابط الموقع
        @JavascriptInterface public String kvGet() {
            try (InputStream in = openFileInput("webkv.json")) {
                ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] buf = new byte[8192]; int n;
                while ((n = in.read(buf)) > 0) o.write(buf, 0, n);
                return o.toString("UTF-8");
            } catch (Exception e) { return ""; }
        }
        @JavascriptInterface public void kvSet(String json) {
            if (json == null || json.length() > 2000000) return;
            try (OutputStream out = openFileOutput("webkv.json", MODE_PRIVATE)) { out.write(json.getBytes("UTF-8")); } catch (Exception ignored) { }
        }
        @JavascriptInterface public void update(String url) {
            webUpdates = true;
            if (url == null || !(url.startsWith("https://jamaaplay.com/") || url.startsWith("https://github.com/waelapp/jamaa/releases/"))) return;
            ui.post(() -> { if (progress == null) startUpdate(url); });
        }
    }

    void loadExt() {
        try (BufferedReader r = new BufferedReader(new InputStreamReader(getAssets().open("web/ext/ext.txt"), "UTF-8"))) {
            String line;
            while ((line = r.readLine()) != null) {
                String[] p = line.split("\t");
                if (p.length == 3) EXT.put(p[0], new String[]{p[1], p[2]});
            }
        } catch (Exception ignored) { }   // لو ما فيه ملفات مدموجة تنقرأ من النت عادي
    }
    Dialog progress;
    TextView progressMsg;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        try {
            android.content.pm.PackageInfo pi = getPackageManager().getPackageInfo(getPackageName(), 0);
            versionCode = pi.versionCode;
            versionName = pi.versionName;
        } catch (Exception ignored) { }

        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON | WindowManager.LayoutParams.FLAG_FULLSCREEN);
        loadExt();
        root = new FrameLayout(this);
        root.setBackgroundColor(0xFF0D0A1D);

        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        s.setUserAgentString(s.getUserAgentString() + " JamaaApp/" + versionCode + (BUNDLE ? " JamaaBeta" : ""));
        // أسرع: رسم بكرت الشاشة + تجهيز الصفحة قبل ما تظهر + أولوية عالية لمعالج الصفحة
        web.setLayerType(View.LAYER_TYPE_HARDWARE, null);
        if (Build.VERSION.SDK_INT >= 23) s.setOffscreenPreRaster(true);
        if (Build.VERSION.SDK_INT >= 26) web.setRendererPriorityPolicy(WebView.RENDERER_PRIORITY_IMPORTANT, false);
        web.addJavascriptInterface(new Bridge(), "JamaaApp");
        web.setBackgroundColor(0xFF0D0A1D);
        web.setFocusable(true);
        web.setFocusableInTouchMode(true);
        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                String u = req.getUrl().toString();
                // 🧪 صفحة اللعبة نفسها من داخل التطبيق (فورية بدون انتظار النت) — ونجيب أحدث نسخة بالخلفية للمرة الجاية
                if (BUNDLE && req.isForMainFrame() && "GET".equals(req.getMethod()) && isHome(u)) {
                    try {
                        // إعادة تحميل أثناء التشغيل (مو أول فتحة) والنسخة قديمة: نجيب الجديدة الحين عشان التحديث يوصل فوراً
                        if (pageReady && System.currentTimeMillis() - bundleAt > 5 * 60000) fetchBundle();
                        java.io.File f = new java.io.File(getFilesDir(), "tv.html");
                        InputStream in = f.length() > 20000 ? new java.io.FileInputStream(f) : getAssets().open("web/tv.html");
                        WebResourceResponse r = new WebResourceResponse("text/html", "utf-8", in);
                        Map<String, String> h = new HashMap<>();
                        h.put("Cache-Control", "no-store");
                        r.setResponseHeaders(h);
                        refreshBundle();
                        return r;
                    } catch (Exception ignored) { }
                }
                String[] ext = EXT.get(u);
                if (ext != null) {
                    try {
                        WebResourceResponse r = new WebResourceResponse(ext[1], "utf-8", getAssets().open("web/ext/" + ext[0]));
                        Map<String, String> h = new HashMap<>();
                        h.put("Access-Control-Allow-Origin", "*");
                        h.put("Cache-Control", "max-age=31536000");
                        r.setResponseHeaders(h);
                        return r;
                    } catch (Exception ignored) { }
                }
                String base = null;
                for (String bs : BASES) if (u.startsWith(bs)) { base = bs; break; }
                if (base != null) {
                    String name = u.substring(base.length());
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
                return host == null || !(host.endsWith("github.io") || host.equals("jamaaplay.com") || host.equals("www.jamaaplay.com"));   // ما نطلع من اللعبة لمواقع ثانية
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
        ui.postDelayed(() -> { if (!webUpdates) checkUpdate(false); }, 60000);   // احتياط لو الصفحة ما تولت التحديثات
    }

    // ------------------------------------------------------------------ الانترو (داخل التطبيق)
    View buildIntro() {
        FrameLayout f = new FrameLayout(this);
        GradientDrawable bg = new GradientDrawable();
        bg.setGradientType(GradientDrawable.RADIAL_GRADIENT);
        bg.setColors(new int[]{0xFF3A2A8C, 0xFF1B1030});
        bg.setGradientRadius(dp(520));
        f.setBackground(bg);

        LinearLayout col = new LinearLayout(this);
        col.setOrientation(LinearLayout.VERTICAL);
        col.setGravity(Gravity.CENTER_HORIZONTAL);

        ImageView mark = new ImageView(this);
        mark.setImageBitmap(asset("web/mark.webp"));
        mark.setAdjustViewBounds(true);
        col.addView(mark, new LinearLayout.LayoutParams(dp(170), -2));

        ImageView word = new ImageView(this);
        word.setImageBitmap(asset("web/word.webp"));
        word.setAdjustViewBounds(true);
        LinearLayout.LayoutParams wl = new LinearLayout.LayoutParams(dp(200), -2);
        wl.topMargin = dp(10);
        col.addView(word, wl);

        // JamaaPlay المرسومة (J و P ذهبي) — نفس انترو الموقع
        ImageView by = new ImageView(this);
        by.setImageBitmap(asset("web/jamaaplay.webp"));
        by.setAdjustViewBounds(true);
        LinearLayout.LayoutParams yl = new LinearLayout.LayoutParams(dp(130), -2);
        yl.topMargin = dp(10);
        col.addView(by, yl);

        f.addView(col, new FrameLayout.LayoutParams(-2, -2, Gravity.CENTER));

        // شريط السدو بعرض الشاشة في الأسفل (نفس سدو الشعار)
        View bar = new View(this);
        bar.setBackground(saduStrip(dp(26)));
        f.addView(bar, new FrameLayout.LayoutParams(-1, dp(26), Gravity.BOTTOM));

        // الحركة
        mark.setScaleX(0.6f); mark.setScaleY(0.6f); mark.setAlpha(0f);
        mark.animate().scaleX(1).scaleY(1).alpha(1).setStartDelay(150).setDuration(800).setInterpolator(new OvershootInterpolator(1.6f)).start();
        word.setTranslationY(dp(30)); word.setAlpha(0f);
        word.animate().translationY(0).alpha(1).setStartDelay(700).setDuration(600).setInterpolator(new DecelerateInterpolator()).start();
        bar.setTranslationY(dp(26));
        bar.animate().translationY(0).setStartDelay(500).setDuration(600).setInterpolator(new DecelerateInterpolator()).start();
        by.setAlpha(0f);
        by.animate().alpha(1).setStartDelay(1200).setDuration(500).start();
        return f;
    }

    // شريط السدو: عنابي + تعرّج كريمي + مثلثات كهرمانية (نفس الشعار)
    BitmapDrawable saduStrip(int h) {
        float s = h / 24f; int w = Math.round(32 * s);
        Bitmap b = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888);
        Canvas c = new Canvas(b);
        c.drawColor(0xFF7C2230);
        Paint z = new Paint(Paint.ANTI_ALIAS_FLAG);
        z.setStyle(Paint.Style.STROKE); z.setStrokeWidth(2.6f * s); z.setColor(0xFFFFF3EA);
        Path zp = new Path(); zp.moveTo(0, 18 * s); zp.lineTo(16 * s, 6 * s); zp.lineTo(32 * s, 18 * s);
        c.drawPath(zp, z);
        Paint a = new Paint(Paint.ANTI_ALIAS_FLAG); a.setColor(0xFFFFC94D);
        Path t = new Path();
        t.moveTo(10.5f * s, 20.5f * s); t.lineTo(21.5f * s, 20.5f * s); t.lineTo(16 * s, 13 * s); t.close();
        t.moveTo(-5.5f * s, 3.5f * s); t.lineTo(5.5f * s, 3.5f * s); t.lineTo(0, 11 * s); t.close();
        t.moveTo(26.5f * s, 3.5f * s); t.lineTo(37.5f * s, 3.5f * s); t.lineTo(32 * s, 11 * s); t.close();
        c.drawPath(t, a);
        BitmapDrawable d = new BitmapDrawable(getResources(), b);
        d.setTileModeX(Shader.TileMode.REPEAT);
        return d;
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
        themed("👋 الخروج من جمعة", "تبغى تطلع من اللعبة؟", new String[]{"خروج", "رجوع للعبة"}, i -> { if (i == 0) finish(); });
    }

    // قائمة مخفية: ضغطة طويلة على زر الرجوع، أو زر القائمة/الإعدادات
    void showMenu() {
        String[] items = {"🔄 إعادة تحميل اللعبة", "🧹 مسح الذاكرة المؤقتة وإعادة التحميل", "⬆️ البحث عن تحديث للتطبيق", "ℹ️ الإصدار " + versionName, "🚪 خروج"};
        themedList("⚙️ جمعة — الإعدادات", items, i -> {
            if (i == 0) web.reload();
            else if (i == 1) { web.clearCache(true); web.reload(); Toast.makeText(this, "تم مسح الذاكرة المؤقتة", Toast.LENGTH_SHORT).show(); }
            else if (i == 2) checkUpdate(true);
            else if (i == 4) finish();
        });
    }

    // ------------------------------------------------------------------ التحديث التلقائي
    void checkUpdate(boolean manual) {
        if (manual) Toast.makeText(this, "جاري البحث عن تحديث…", Toast.LENGTH_SHORT).show();
        new Thread(() -> {
            try {
                int latest = 0; String apk = null, body = "";
                try {   // أولاً من دومين جمعة
                    JSONObject j = new JSONObject(new String(get(APPJSON + "?t=" + System.currentTimeMillis()), "UTF-8"));
                    latest = j.optInt("v", 0); apk = j.optString("url", null); body = j.optString("notes", "");
                    if (apk != null && !apk.startsWith("https://jamaaplay.com/")) apk = null;
                } catch (Exception e1) { latest = 0; apk = null; }
                if (!BUNDLE && (apk == null || latest <= 0)) {   // احتياط: GitHub Releases (النسخة التجريبية تتحدث من app-beta.json بس)
                    JSONObject rel = new JSONObject(new String(get(RELEASES), "UTF-8"));
                    latest = Integer.parseInt(rel.optString("tag_name", "v0").replaceAll("[^0-9]", "0"));
                    JSONArray assets = rel.optJSONArray("assets");
                    for (int i = 0; assets != null && i < assets.length(); i++) {
                        JSONObject a = assets.getJSONObject(i);
                        if (a.optString("name").endsWith(".apk")) { apk = a.optString("browser_download_url"); break; }
                    }
                    body = rel.optString("body", "");
                }
                final String url = apk;
                final int lv = latest;
                final String notes = body;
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
        themed("⬆️ تحديث جديد متوفر", "نسخة جديدة من جمعة (" + v + ") جاهزة." + (notes.isEmpty() ? "" : "\n" + notes),
                new String[]{"تحديث الآن", "لاحقاً"}, i -> { if (i == 0) startUpdate(url); });
    }

    void startUpdate(String url) {
        if (Build.VERSION.SDK_INT >= 26 && !getPackageManager().canRequestPackageInstalls()) {
            try { pendingUpdate = new JSONObject().put("url", url); } catch (Exception ignored) { }
            themed("🔐 مطلوب إذن التثبيت", "اسمح لجمعة بتثبيت التحديثات من الشاشة الجاية، ثم ارجع وبيكمل التحديث تلقائياً.",
                    new String[]{"فتح الإعدادات", "إلغاء"}, i -> {
                        if (i != 0) { pendingUpdate = null; return; }
                        try {
                            startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + getPackageName())));
                        } catch (Exception ex) {
                            startActivity(new Intent(Settings.ACTION_SECURITY_SETTINGS));
                        }
                    });
            return;
        }
        progress = themed("⬇️ جاري تنزيل التحديث…", "0%", new String[0], null);
        progress.setCancelable(false);
        progressMsg = (TextView) progress.findViewById(MSG_ID);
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
                            if (p != last) { last = p; final int pp = p; ui.post(() -> { if (progressMsg != null) progressMsg.setText(pp + "%"); }); }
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

    // ------------------------------------------------------------------ نوافذ بنفس تصميم جمعة
    static final int MSG_ID = 0x7f0a1001;
    interface Pick { void on(int i); }

    Dialog baseDialog(String title, String msg, LinearLayout[] holder) {
        Dialog d = new Dialog(this);
        d.requestWindowFeature(android.view.Window.FEATURE_NO_TITLE);
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setGravity(Gravity.CENTER_HORIZONTAL);
        box.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        box.setPadding(dp(34), dp(30), dp(34), dp(30));
        GradientDrawable bg = new GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM, new int[]{0xFF241C55, 0xFF1A1440});
        bg.setCornerRadius(dp(28));
        bg.setStroke(dp(1), 0x33FFFFFF);
        box.setBackground(bg);
        TextView t = new TextView(this);
        t.setText(title);
        t.setTextColor(Color.WHITE);
        t.setTextSize(26);
        t.setTypeface(Typeface.DEFAULT_BOLD);
        t.setGravity(Gravity.CENTER);
        box.addView(t);
        TextView m = new TextView(this);
        m.setId(MSG_ID);
        m.setText(msg);
        m.setTextColor(0xFFC9C2EE);
        m.setTextSize(19);
        m.setGravity(Gravity.CENTER);
        m.setLineSpacing(0, 1.25f);
        m.setPadding(0, dp(10), 0, dp(22));
        if (msg == null || msg.isEmpty()) m.setVisibility(View.GONE);
        box.addView(m);
        LinearLayout row = new LinearLayout(this);
        row.setGravity(Gravity.CENTER);
        box.addView(row, new LinearLayout.LayoutParams(-1, -2));
        holder[0] = row;
        d.setContentView(box, new android.view.ViewGroup.LayoutParams(dp(560), -2));
        if (d.getWindow() != null) {
            d.getWindow().setBackgroundDrawable(new ColorDrawable(Color.TRANSPARENT));
            d.getWindow().setDimAmount(0.6f);
        }
        return d;
    }

    TextView pill(String text, boolean primary) {
        TextView b = new TextView(this);
        b.setText(text);
        b.setTextSize(21);
        b.setTypeface(Typeface.DEFAULT_BOLD);
        b.setGravity(Gravity.CENTER);
        b.setPadding(dp(30), dp(14), dp(30), dp(14));
        b.setFocusable(true);
        b.setClickable(true);
        GradientDrawable normal = primary
                ? new GradientDrawable(GradientDrawable.Orientation.RIGHT_LEFT, new int[]{0xFFFF6B6B, 0xFFFFC94D})
                : new GradientDrawable();
        if (!primary) normal.setColor(0x24FFFFFF);
        normal.setCornerRadius(dp(18));
        GradientDrawable focused = primary
                ? new GradientDrawable(GradientDrawable.Orientation.RIGHT_LEFT, new int[]{0xFFFF6B6B, 0xFFFFC94D})
                : new GradientDrawable();
        if (!primary) focused.setColor(0x3DFFFFFF);
        focused.setCornerRadius(dp(18));
        focused.setStroke(dp(4), Color.WHITE);
        StateListDrawable sl = new StateListDrawable();
        sl.addState(new int[]{android.R.attr.state_focused}, focused);
        sl.addState(new int[]{android.R.attr.state_pressed}, focused);
        sl.addState(new int[]{}, normal);
        b.setBackground(sl);
        b.setTextColor(primary ? 0xFF2A1200 : Color.WHITE);
        return b;
    }

    Dialog themed(String title, String msg, String[] buttons, Pick pick) {
        LinearLayout[] h = new LinearLayout[1];
        Dialog d = baseDialog(title, msg, h);
        h[0].setOrientation(LinearLayout.HORIZONTAL);
        TextView first = null;
        for (int i = 0; i < buttons.length; i++) {
            final int idx = i;
            TextView b = pill(buttons[i], i == 0);
            b.setOnClickListener(v -> { d.dismiss(); if (pick != null) pick.on(idx); });
            LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, -2, 1);
            lp.setMargins(dp(8), 0, dp(8), 0);
            h[0].addView(b, lp);
            if (first == null) first = b;
        }
        d.show();
        if (first != null) first.requestFocus();
        return d;
    }

    Dialog themedList(String title, String[] items, Pick pick) {
        LinearLayout[] h = new LinearLayout[1];
        Dialog d = baseDialog(title, "", h);
        h[0].setOrientation(LinearLayout.VERTICAL);
        TextView first = null;
        for (int i = 0; i < items.length; i++) {
            final int idx = i;
            TextView b = pill(items[i], false);
            b.setGravity(Gravity.CENTER_VERTICAL | Gravity.START);
            b.setOnClickListener(v -> { d.dismiss(); pick.on(idx); });
            LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1, -2);
            lp.setMargins(0, dp(6), 0, dp(6));
            h[0].addView(b, lp);
            if (first == null) first = b;
        }
        d.show();
        if (first != null) first.requestFocus();
        return d;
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

    // 🧪 هل الرابط هو صفحة اللعبة؟ (jamaaplay.com/tv مع أو بدون ?…)
    static boolean isHome(String u) {
        for (String bs : new String[]{"https://jamaaplay.com/", "https://www.jamaaplay.com/"}) {
            if (!u.startsWith(bs)) continue;
            String p = u.substring(bs.length()); int q = p.indexOf('?'); if (q >= 0) p = p.substring(0, q); q = p.indexOf('#'); if (q >= 0) p = p.substring(0, q);
            return p.equals("tv") || p.equals("tv.html");
        }
        return false;
    }
    volatile long bundleAt = 0;
    // 🧪 تحديث اللعبة المدموجة: ننزّل أحدث صفحة من الموقع ونحفظها — بالخلفية عند الفتح، ومباشرة عند إعادة التحميل
    void refreshBundle() {
        if (System.currentTimeMillis() - bundleAt < 5 * 60000) return;
        bundleAt = System.currentTimeMillis();
        new Thread(this::fetchBundle).start();
    }
    synchronized boolean fetchBundle() {
        try {
            byte[] b = get("https://jamaaplay.com/tv?bundle=" + System.currentTimeMillis());
            bundleAt = System.currentTimeMillis();
            String s = new String(b, "UTF-8");
            if (b.length < 20000 || !s.contains("</html>") || !s.contains("id=\"tv\"")) return false;
            java.io.File f = new java.io.File(getFilesDir(), "tv.html"), tmp = new java.io.File(getFilesDir(), "tv.html.tmp");
            if (f.exists() && f.length() == b.length) {
                byte[] old = new byte[(int) f.length()];
                try (java.io.FileInputStream fi = new java.io.FileInputStream(f)) { int off = 0, n; while (off < old.length && (n = fi.read(old, off, old.length - off)) > 0) off += n; }
                if (java.util.Arrays.equals(old, b)) return true;
            }
            try (java.io.FileOutputStream o = new java.io.FileOutputStream(tmp)) { o.write(b); }
            if (!tmp.renameTo(f)) { f.delete(); tmp.renameTo(f); }
            return true;
        } catch (Exception e) { bundleAt = 0; return false; }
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
