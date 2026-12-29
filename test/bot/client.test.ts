import { describe, expect, it } from 'bun:test';
import { Boom } from '@hapi/boom';
import { DisconnectReason } from '@whiskeysockets/baileys';
import { getDisconnectDetails } from '../../src/bot/client.js';

describe('getDisconnectDetails', () => {
  it('marks loggedOut (401) as non-reconnectable and preserves status code and reason', () => {
    const details = getDisconnectDetails({
      error: new Boom('Stream Errored (conflict)', { statusCode: DisconnectReason.loggedOut }),
    });

    expect(details).toEqual({
      statusCode: 401,
      reason: 'Stream Errored (conflict)',
      shouldReconnect: false,
    });
  });

  it('marks transient Boom errors as reconnectable with status code and reason', () => {
    const details = getDisconnectDetails({
      error: new Boom('Connection Closed', { statusCode: DisconnectReason.connectionClosed }),
    });

    expect(details).toEqual({
      statusCode: 428,
      reason: 'Connection Closed',
      shouldReconnect: true,
    });
  });

  it('handles plain errors without Boom output safely', () => {
    const details = getDisconnectDetails({
      error: new Error('network reset'),
    });

    expect(details).toEqual({
      statusCode: undefined,
      reason: 'network reset',
      shouldReconnect: true,
    });
  });

  it('handles missing lastDisconnect payload safely', () => {
    expect(getDisconnectDetails(undefined)).toEqual({
      statusCode: undefined,
      reason: undefined,
      shouldReconnect: true,
    });
  });
});
