import type {ServiceModule} from '@dogapp/shared-types';

export class ServiceRegistry {
  private services: ServiceModule[] = [];

  register(service: ServiceModule) {
    this.services.push(service);
  }

  getAll() {
    return [...this.services].sort((a, b) => a.getTabConfig().order - b.getTabConfig().order);
  }
}
