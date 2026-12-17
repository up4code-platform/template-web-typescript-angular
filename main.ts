import { Component, signal } from "@angular/core"
import { bootstrapApplication } from "@angular/platform-browser"

@Component({
	selector: "app-root",
	template: `<div style="cursor: pointer; font-size: 32px" (click)="clicks.set(clicks() + 1)">You clicked {{ clicks() }} times</div>`,
})
class App {
	clicks = signal(0)
}

bootstrapApplication(App)
