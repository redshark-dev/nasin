package online.redshark.nasin;

import android.os.Bundle;
import android.webkit.WebView;
import androidx.activity.OnBackPressedCallback;
import androidx.appcompat.app.AppCompatDelegate;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(Appearance.class);
        super.onCreate(savedInstanceState);
        // Back goes to the previous page. On the first page it leaves the app.
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                WebView view = getBridge().getWebView();
                if (view.canGoBack()) view.goBack();
                else moveTaskToBack(true);
            }
        });
    }

    /** Gives the system bars and what lies behind them the appearance chosen in the app. */
    @CapacitorPlugin(name = "Appearance")
    public static class Appearance extends Plugin {
        @PluginMethod
        public void setStyle(PluginCall call) {
            String style = call.getString("style", "DEFAULT");
            int mode = style.equals("DARK") ? AppCompatDelegate.MODE_NIGHT_YES
                : style.equals("LIGHT") ? AppCompatDelegate.MODE_NIGHT_NO
                : AppCompatDelegate.MODE_NIGHT_FOLLOW_SYSTEM;
            getActivity().runOnUiThread(() -> AppCompatDelegate.setDefaultNightMode(mode));
            call.resolve();
        }
    }
}
