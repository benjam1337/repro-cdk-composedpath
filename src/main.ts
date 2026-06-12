import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// Artificially delay client bootstrap (and therefore hydration) so there is a
// comfortable window to click on the mat-form-field while the event-replay
// contract is still queueing events. In a real app this window exists on slow
// devices/networks; the delay just makes the repro deterministic.
const HYDRATION_DELAY_MS = 20_000;

console.log(`[repro] hydration delayed by ${HYDRATION_DELAY_MS}ms — click the form field now`);

setTimeout(() => {
  bootstrapApplication(App, appConfig)
    .then(() => console.log('[repro] hydrated — queued events are being replayed'))
    .catch((err) => console.error(err));
}, HYDRATION_DELAY_MS);
