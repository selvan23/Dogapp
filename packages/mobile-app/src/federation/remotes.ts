export interface RemoteService {
  remote: string;
  exposedModule: string;
}

export const remoteServices: RemoteService[] = [
  {remote: 'feed', exposedModule: './ServiceModule'},
  {remote: 'dating', exposedModule: './ServiceModule'},
  {remote: 'shop', exposedModule: './ServiceModule'},
  {remote: 'health', exposedModule: './ServiceModule'}
];
