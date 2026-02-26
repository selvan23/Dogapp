export const analytics = {
  track(event: string, payload?: Record<string, unknown>) {
    return {event, payload};
  }
};
