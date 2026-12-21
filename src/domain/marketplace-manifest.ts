import { InvalidProjectError } from './errors.ts';
import { isRecord } from './record.ts';

export const MARKETPLACE_MANIFEST_PATH = 'hacs.json';

export interface MarketplaceManifest {
  contentInRoot: boolean;
  filename: string | undefined;
  name: string | undefined;
  obsoleteKeys: readonly ObsoleteKey[];
  zipRelease: boolean;
}

export interface ObsoleteKey {
  key: string;
  reason: string;
}

const OBSOLETE_KEYS: Record<string, string> = {
  hacs: 'the Home Assistant Marketplace reads the minimum HACS version but never compares it',
  render_readme: 'the Home Assistant Marketplace no longer reads it',
};

export function parseMarketplaceManifest(text: string): MarketplaceManifest {
  let declared: unknown;
  try {
    declared = JSON.parse(text);
  } catch {
    throw new InvalidProjectError(`${MARKETPLACE_MANIFEST_PATH} is not valid JSON`);
  }
  if (!isRecord(declared) || Array.isArray(declared)) {
    throw new InvalidProjectError(`${MARKETPLACE_MANIFEST_PATH} must hold a JSON object`);
  }

  return {
    contentInRoot: optionalBoolean(declared, 'content_in_root'),
    filename: optionalText(declared, 'filename'),
    name: optionalText(declared, 'name'),
    obsoleteKeys: Object.entries(OBSOLETE_KEYS)
      .filter(([key]) => key in declared)
      .map(([key, reason]) => ({
        key,
        reason,
      })),
    zipRelease: optionalBoolean(declared, 'zip_release'),
  };
}

function optionalBoolean(keys: Record<string, unknown>, key: string): boolean {
  const value = keys[key];
  if (value !== undefined && typeof value !== 'boolean') {
    throw new InvalidProjectError(`${key} in ${MARKETPLACE_MANIFEST_PATH} must be true or false`);
  }

  return value ?? false;
}

function optionalText(keys: Record<string, unknown>, key: string): string | undefined {
  const value = keys[key];
  if (value !== undefined && (typeof value !== 'string' || value.trim() === '')) {
    throw new InvalidProjectError(
      `${key} in ${MARKETPLACE_MANIFEST_PATH} must be a non-empty string`,
    );
  }

  return value;
}
