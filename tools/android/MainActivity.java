package __PAQUETE__;

import android.graphics.Rect;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.view.View;
import android.view.WindowManager;
import android.webkit.WebView;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.Collections;

/** Run Scooter en Android: pantalla completa, sin rebotes de página y con los bordes para el juego mientras se corre. */
public class MainActivity extends BridgeActivity {

    @Override
    public void onCreate(Bundle estado) {
        registerPlugin(Pantalla.class);
        super.onCreate(estado);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            WindowManager.LayoutParams p = getWindow().getAttributes();
            p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(p);
        }
        WebView w = getBridge().getWebView();
        w.setOverScrollMode(View.OVER_SCROLL_NEVER);
        w.setVerticalScrollBarEnabled(false);
        w.setHorizontalScrollBarEnabled(false);
        w.getSettings().setTextZoom(100);
        w.getSettings().setSupportZoom(false);
        completa();
    }

    @Override
    public void onWindowFocusChanged(boolean foco) {
        super.onWindowFocusChanged(foco);
        if (foco) completa();
    }

    /** Esconde las barras; si alguien desliza desde el borde, salen un momento por encima y se van solas. */
    private void completa() {
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        c.hide(WindowInsetsCompat.Type.systemBars());
    }

    @CapacitorPlugin(name = "Pantalla")
    public static class Pantalla extends Plugin {

        /** ¿Navega con gestos o con botones? ¿Cuánto mide la franja de abajo donde empieza el gesto de ir al inicio? */
        @PluginMethod
        public void datos(PluginCall llamada) {
            getActivity().runOnUiThread(() -> {
                int modo = Settings.Secure.getInt(getContext().getContentResolver(), "navigation_mode", 0);
                float d = getContext().getResources().getDisplayMetrics().density;
                int abajo = 0;
                WindowInsetsCompat i = ViewCompat.getRootWindowInsets(getActivity().getWindow().getDecorView());
                if (i != null) {
                    Insets g = i.getInsetsIgnoringVisibility(WindowInsetsCompat.Type.mandatorySystemGestures() | WindowInsetsCompat.Type.navigationBars());
                    abajo = Math.round(g.bottom / d);
                }
                JSObject r = new JSObject();
                r.put("gestos", modo == 2);
                r.put("abajo", modo == 2 ? abajo : 0);
                llamada.resolve(r);
            });
        }

        /** Mientras se corre, deslizar desde los lados cambia de carril en vez de volver atrás, y la pantalla no se apaga. */
        @PluginMethod
        public void jugar(PluginCall llamada) {
            boolean on = Boolean.TRUE.equals(llamada.getBoolean("on", false));
            getActivity().runOnUiThread(() -> {
                View v = getBridge().getWebView();
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    v.setSystemGestureExclusionRects(on ? Collections.singletonList(new Rect(0, 0, v.getWidth(), v.getHeight())) : Collections.<Rect>emptyList());
                }
                if (on) getActivity().getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                else getActivity().getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                llamada.resolve();
            });
        }
    }
}
