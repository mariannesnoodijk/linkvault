export type Bookmark = {
  id: string;
  url: string;
  title: string;
  tags: string[];
  createdAt: string;
};

export type BookmarkFormValues = {
  title: string;
  url: string;
  tags: string[];
};
