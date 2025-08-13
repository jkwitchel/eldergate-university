import { generateWeekNames } from '@/data/calendar';
import { emitToChannel } from '@/sockets';

export class DeansConsole extends Application {
	static override get defaultOptions(): any {
		return foundry.utils.mergeObject(super.defaultOptions, {
			id: 'eldergate-deans-console',
			classes: ['eldergate-app'],
			title: "Dean's Console",
			width: 760,
			height: 640,
			template: 'templates/deans-console.hbs'
		});
	}

	override async getData(): Promise<any> {
		const cal = game.settings.get('eldergate', 'triCalendarPreset');
		return { weekNames: generateWeekNames(cal) };
	}

	override activateListeners(html: JQuery): void {
		html.on('click', '[data-action="advance-week"]', async () => {
			// Advance week counter stored somewhere central; here, broadcast only (scaffold)
			emitToChannel('week:advance', { trimesterId: 'tbd', newWeekNumber: -1 });
			ui.notifications?.info?.('Advanced week (broadcast)');
		});
	}
}


