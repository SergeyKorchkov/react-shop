const parseBooleanFlag = (value: string | undefined, defaultValue: boolean) => {
  if (value === undefined) {
    return defaultValue;
  }

  return value === "true";
};

export const featureFlags = {
  showAdminPage: parseBooleanFlag(process.env.REACT_APP_FEATURE_ADMIN, true),
  showTechBadges: parseBooleanFlag(process.env.REACT_APP_FEATURE_BADGES, true),
};
