import type {ServiceId} from '@dogapp/shared-types';

type NavigateFn = (serviceId: ServiceId) => void;

let navigateFn: NavigateFn | null = null;

export function registerSuperAppNavigator(fn: NavigateFn) {
  navigateFn = fn;
}

export function navigateToService(serviceId: ServiceId) {
  navigateFn?.(serviceId);
}
