import dating from '@dogapp/dog-dating-service';
import feed from '@dogapp/dog-feed-service';
import health from '@dogapp/dog-health-service';
import shop from '@dogapp/dog-shop-service';
import type {ServiceModule} from '@dogapp/shared-types';

export const localServices: ServiceModule[] = [feed, dating, shop, health];
export const services = localServices;
