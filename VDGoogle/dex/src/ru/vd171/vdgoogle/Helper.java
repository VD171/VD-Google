/*
 * ======================================================================
 *  VD GOOGLE  ::  your Google services, read on-device
 *  RCS, Google Wallet and Play Integrity attestations, read on-device via root.
 *
 *  Copyright (C) 2026  VD171
 *  SPDX-License-Identifier: AGPL-3.0-or-later
 *
 *  Free software under the GNU AGPL v3 or later. NETWORK COPYLEFT: run a
 *  modified version, even as a service, and you MUST offer its source.
 *
 *  Site           : https://vd171.ru
 *  Site           : https://vd.priv8.ru
 *  Site           : https://vd171.github.io/VD-Modules/
 *  Source         : https://github.com/VD171/VD-Google
 *  GitHub         : @VD171 https://github.com/VD171
 *  XDA-Developers : @VD171 https://xdaforums.com/m/vd171.4699873/
 *  XDA thread     : https://xdaforums.com/t/VD-Google.4803837/
 *  Telegram       : @VD_Priv8 https://t.me/VD_Priv8
 *  Channel        : @Priv8_VD https://t.me/Priv8_VD
 *  Discord        : @VD.Priv8 https://discord.com/users/1296831918989639721
 *  E-mail         : vd.priv8@pm.me
 * ======================================================================
 *
 *  Framework helper dex, invoked via app_process from the WebUI:
 *     CLASSPATH=<dex> app_process /system/bin ru.vd171.vdgoogle.Helper appinfo <userId> <pkg...>
 *  Prints one JSON object: the human label and a small PNG icon (base64) for each
 *  package, so the WebUI attestations list shows the same icon and name the native
 *  app shows. The shell cannot resolve an app's localized label or icon; only the
 *  PackageManager can. Reads are context-free (IPackageManager via ServiceManager,
 *  no ActivityThread), so it never hangs. The WebUI only uses the dex when present
 *  and falls back to the package id otherwise, so shipping without it is safe.
 */
package ru.vd171.vdgoogle;

import android.content.pm.ApplicationInfo;
import android.content.res.AssetManager;
import android.content.res.Resources;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Path;
import android.graphics.RectF;
import android.graphics.drawable.Drawable;
import android.os.Build;
import android.os.IBinder;
import java.io.ByteArrayOutputStream;
import java.lang.reflect.Method;
import java.util.Base64;

public final class Helper {

    private static ApplicationInfo appInfo(String pkg, int userId) throws Exception {
        Class<?> sm = Class.forName("android.os.ServiceManager");
        IBinder binder = (IBinder) sm.getMethod("getService", String.class).invoke(null, "package");
        if (binder == null) throw new IllegalStateException("package service unavailable");
        Class<?> stub = Class.forName("android.content.pm.IPackageManager$Stub");
        Object ipm = stub.getMethod("asInterface", IBinder.class).invoke(null, binder);
        Method gai = null;
        for (Method m : ipm.getClass().getMethods()) {
            if ("getApplicationInfo".equals(m.getName()) && m.getParameterTypes().length == 3) { gai = m; break; }
        }
        if (gai == null) throw new NoSuchMethodException("getApplicationInfo");
        Class<?>[] pt = gai.getParameterTypes();
        Object flags = (pt[1] == long.class) ? (Object) 0L : (Object) 0;
        ApplicationInfo ai = (ApplicationInfo) gai.invoke(ipm, pkg, flags, userId);
        if (ai == null) throw new IllegalStateException("no ApplicationInfo for " + pkg);
        return ai;
    }

    private static Resources apkResources(ApplicationInfo ai) throws Exception {
        String apk = (ai.sourceDir != null) ? ai.sourceDir : ai.publicSourceDir;
        if (apk == null) return null;
        AssetManager am = AssetManager.class.getDeclaredConstructor().newInstance();
        AssetManager.class.getMethod("addAssetPath", String.class).invoke(am, apk);
        return new Resources(am, Resources.getSystem().getDisplayMetrics(),
                             Resources.getSystem().getConfiguration());
    }

    private static String labelOf(ApplicationInfo ai) {
        CharSequence nl = ai.nonLocalizedLabel;
        if (nl != null) {
            String s = nl.toString().trim();
            if (!s.isEmpty()) return s;
        }
        if (ai.labelRes != 0) {
            try {
                Resources r = apkResources(ai);
                if (r != null) {
                    String s = r.getString(ai.labelRes);
                    if (s != null && !s.trim().isEmpty()) return s.trim();
                }
            } catch (Throwable ignore) {}
        }
        return ai.packageName;
    }

    private static String iconB64(ApplicationInfo ai) {
        try {
            int resId = ai.icon;
            Resources res = apkResources(ai);
            if (resId == 0 || res == null) return "";
            Drawable d = res.getDrawable(resId, null);
            if (d == null) return "";
            int size = 144;
            Bitmap bmp = Bitmap.createBitmap(size, size, Bitmap.Config.ARGB_8888);
            Canvas canvas = new Canvas(bmp);
            float r = size * 0.22f;
            Path clip = new Path();
            clip.addRoundRect(new RectF(0, 0, size, size), r, r, Path.Direction.CW);
            canvas.clipPath(clip);
            boolean adaptive = false;
            if (Build.VERSION.SDK_INT >= 26) {
                try { adaptive = Class.forName("android.graphics.drawable.AdaptiveIconDrawable").isInstance(d); }
                catch (Throwable ignore) {}
            }
            if (adaptive) {
                int bleed = size / 6;
                d.setBounds(-bleed, -bleed, size + bleed, size + bleed);
            } else {
                d.setBounds(0, 0, size, size);
            }
            d.draw(canvas);
            ByteArrayOutputStream bos = new ByteArrayOutputStream();
            bmp.compress(Bitmap.CompressFormat.PNG, 100, bos);
            return Base64.getEncoder().encodeToString(bos.toByteArray());
        } catch (Throwable e) {
            return "";
        }
    }

    private static String esc(String s) {
        if (s == null) return "";
        StringBuilder b = new StringBuilder();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            switch (c) {
                case '"': b.append("\\\""); break;
                case '\\': b.append("\\\\"); break;
                case '\n': b.append("\\n"); break;
                case '\r': b.append("\\r"); break;
                case '\t': b.append("\\t"); break;
                default: if (c < 0x20) b.append(String.format("\\u%04x", (int) c)); else b.append(c);
            }
        }
        return b.toString();
    }

    public static void main(String[] args) {
        try {
            if (args.length < 1 || !"appinfo".equals(args[0])) {
                System.out.println("{\"ok\":false,\"code\":\"ERR_UNKNOWN_VERB\"}");
                System.out.flush();
                System.exit(0);
                return;
            }
            int userId = 0;
            if (args.length > 1) { try { userId = Integer.parseInt(args[1]); } catch (NumberFormatException ignore) {} }
            StringBuilder sb = new StringBuilder("{\"ok\":true,\"apps\":[");
            boolean first = true;
            for (int i = 2; i < args.length; i++) {
                String pkg = args[i];
                String label = pkg, icon = "";
                try {
                    ApplicationInfo ai = appInfo(pkg, userId);
                    label = labelOf(ai);
                    icon = iconB64(ai);
                } catch (Throwable e) {}
                if (!first) sb.append(',');
                first = false;
                sb.append("{\"package\":\"").append(esc(pkg)).append("\",\"label\":\"").append(esc(label))
                  .append("\",\"icon\":\"").append(icon).append("\"}");
            }
            sb.append("]}");
            System.out.println(sb);
        } catch (Throwable t) {
            System.out.println("{\"ok\":false,\"code\":\"ERR_DEX\",\"message\":\"" + esc(t.toString()) + "\"}");
        }
        System.out.flush();
        System.exit(0);
    }
}
