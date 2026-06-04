import { Astal, Gtk, Gdk } from "ags/gtk3"
import { createPoll } from "ags/time"

export default function StatusBar(gdkmonitor: Gdk.Monitor) {
    const time = createPoll("", 1000, "date +%H:%M:%S")
    const date = createPoll("", 60000, "date '+%A, %d %B'")

    return (
        <window
            name="status-bar"
            class="StatusBar"
            gdkmonitor={gdkmonitor}
            exclusivity={Astal.Exclusivity.EXCLUSIVE}
            anchor={Astal.WindowAnchor.TOP | Astal.WindowAnchor.LEFT | Astal.WindowAnchor.RIGHT}
        >
            <centerbox class="bar-container">
                <box class="bar-island" spacing={18} halign={Gtk.Align.CENTER} valign={Gtk.Align.START}>
                    <box class="bar-island-left" orientation={Gtk.Orientation.VERTICAL} spacing={2} halign={Gtk.Align.START}>
                        <label class="bar-time" label={time} />
                        <label class="bar-date" label={date} />
                    </box>

                    <box class="bar-island-center" spacing={12} halign={Gtk.Align.CENTER}>
                        <box class="island-module" spacing={6} halign={Gtk.Align.CENTER}>
                            <label class="module-icon" label="󰖨" />
                            <label class="module-text" label="Wi-Fi" />
                        </box>
                        <box class="island-module" spacing={6} halign={Gtk.Align.CENTER}>
                            <label class="module-icon" label="󰖿" />
                            <label class="module-text" label="75%" />
                        </box>
                    </box>

                    <box class="bar-island-right" spacing={12} halign={Gtk.Align.END}>
                        <box class="island-module" spacing={6} halign={Gtk.Align.CENTER}>
                            <label class="module-icon" label="󰝤" />
                            <label class="module-text" label="42°C" />
                        </box>
                    </box>
                </box>
            </centerbox>
        </window>
    )
}