import app from "ags/gtk3/app"
import { Gdk } from "ags/gtk3"
import style from "./style.scss"
import StatusBar from "./widget/StatusBar"

app.start({
    css: style,
    main() {
        const monitors = app.get_monitors()
        if (monitors.length === 0) {
            console.log("No monitors found, using default")
            const defaultMonitor = Gdk.Display.get_default()?.get_monitor(0)
            if (defaultMonitor) StatusBar(defaultMonitor)
        } else {
            monitors.map(StatusBar)
        }
    },
    requestHandler(argv: string[], res: (response: any) => void) {
        // D-Bus IPC handler required to prevent instance close
    },
})
