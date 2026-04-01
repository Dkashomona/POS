type SyncItem = {
  id: string;
  type: "CREATE_ORDER";
  payload: any;
};

let queue: SyncItem[] = [];

export function addToQueue(item: SyncItem) {
  queue.push(item);
}

type SyncOptions = {
  retry?: number;
  onSuccess?: (item: SyncItem) => void;
  onError?: (error: any) => void;
};

export async function processQueue(options: SyncOptions = {}) {
  const { retry = 3, onSuccess, onError } = options;

  for (const item of queue) {
    let attempts = 0;

    while (attempts < retry) {
      try {
        await fetch("https://your-api.com/orders", {
          method: "POST",
          body: JSON.stringify(item.payload),
        });

        onSuccess?.(item);
        queue = queue.filter((q) => q.id !== item.id);
        break;
      } catch (err) {
        attempts++;
        if (attempts >= retry) {
          onError?.(err);
        }
      }
    }
  }
}
