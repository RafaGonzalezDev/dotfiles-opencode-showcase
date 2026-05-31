export const REQUIRED_FRAMEWORK_FILES = ['AGENTS.md', 'opencode.json'] as const;
export const OPTIONAL_FRAMEWORK_FILES = ['tui.json'] as const;
export const REQUIRED_CONFIG_DIRECTORIES = ['agents', 'skills'] as const;
export const OPTIONAL_CONFIG_DIRECTORIES = ['themes'] as const;
export const MANAGED_CONFIG_DIRECTORIES = [
  ...REQUIRED_CONFIG_DIRECTORIES,
  ...OPTIONAL_CONFIG_DIRECTORIES,
] as const;

export const REQUIRED_FRAMEWORK_ENTRIES = [
  ...REQUIRED_FRAMEWORK_FILES,
  ...REQUIRED_CONFIG_DIRECTORIES,
] as const;

export const MANAGED_CONFIG_FILES = [
  ...REQUIRED_FRAMEWORK_FILES,
  ...OPTIONAL_FRAMEWORK_FILES,
] as const;

export const MANAGED_CONFIG_ENTRIES = [
  ...MANAGED_CONFIG_FILES,
  ...MANAGED_CONFIG_DIRECTORIES,
] as const;
