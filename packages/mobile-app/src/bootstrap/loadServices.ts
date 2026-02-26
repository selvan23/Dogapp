import type {ServiceModule} from '@dogapp/shared-types';
import {localServices} from './registerServices';
import {remoteServices} from '../federation/remotes';

type RemoteModule = {
  default?: ServiceModule;
};

async function importRemoteService(remote: string, exposedModule: string): Promise<ServiceModule | null> {
  try {
    const repackClient = (await import('@callstack/repack/client')) as {
      Federated?: {
        importModule?: (containerName: string, module: string) => Promise<RemoteModule>;
      };
    };

    const loader = repackClient?.Federated?.importModule;
    if (!loader) {
      return null;
    }

    const mod = await loader(remote, exposedModule);
    return mod?.default ?? null;
  } catch {
    return null;
  }
}

export async function loadServices(): Promise<ServiceModule[]> {
  const modules = await Promise.all(
    remoteServices.map(remote => importRemoteService(remote.remote, remote.exposedModule))
  );

  const resolved = modules.filter((service): service is ServiceModule => Boolean(service));
  return resolved.length > 0 ? resolved : localServices;
}
