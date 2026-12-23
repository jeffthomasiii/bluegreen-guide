package org.justathoughtblog.bluegreenguide;
import android.os.Bundle;
import com.getcapacitor.BridgeActivity;
public class MainActivity extends BridgeActivity {
 @Override public void onCreate(Bundle state) {
  registerPlugin(NavigationPlugin.class);
  super.onCreate(state);
  androidx.core.view.WindowInsetsControllerCompat controller =
      androidx.core.view.WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
  controller.setAppearanceLightStatusBars(true);
  controller.setAppearanceLightNavigationBars(true);
  getWindow().setStatusBarColor(android.graphics.Color.rgb(251,253,255));
  getWindow().setNavigationBarColor(android.graphics.Color.rgb(251,253,255));
 }
}
