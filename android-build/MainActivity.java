package org.justathoughtblog.bluegreenguide;
import android.os.Bundle;
import com.getcapacitor.BridgeActivity;
public class MainActivity extends BridgeActivity {
 @Override public void onCreate(Bundle state) {
  registerPlugin(NavigationPlugin.class);
  super.onCreate(state);
 }
}
