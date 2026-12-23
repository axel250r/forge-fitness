package com.loadoutfit.app;

import android.provider.Settings;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/**
 * Tells the page whether it runs on one of Google's robot phones (Firebase Test Lab, also used
 * by Play's pre-launch report), so automated runs are left out of the anonymous usage counts.
 * The setting is the one Google documents for this purpose.
 */
@CapacitorPlugin(name = "Device")
public class DevicePlugin extends Plugin {
    @PluginMethod
    public void isTestLab(PluginCall call) {
        String v = Settings.System.getString(getContext().getContentResolver(), "firebase.test.lab");
        call.resolve(new JSObject().put("value", "true".equals(v)));
    }
}
