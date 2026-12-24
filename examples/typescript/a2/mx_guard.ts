class Entry {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
  isFolder(): this is Folder {
    return this instanceof Folder;
  }
}

class Folder extends Entry {
  children: Entry[] = [];
}

const entry: Entry = new Folder("src");
if (entry.isFolder()) console.log(entry.name, entry.children.length);
