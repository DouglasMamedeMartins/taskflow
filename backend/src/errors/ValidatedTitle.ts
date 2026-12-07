export class VerifyTitle {
  verifyTypeof = (title: unknown): boolean => {
    return typeof title !== "string";
  };

  verifyEmptyTitle = (title: string): boolean => {
    return !title || title.trim().length === 0;
  };

  verifyTitleLength = (title: string): boolean => {
    return title.length > 80;
  };
}
