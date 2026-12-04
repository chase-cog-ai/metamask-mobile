/* eslint-disable @typescript-eslint/no-shadow -- kept unchanged from the JS implementation */
import Clipboard from '@react-native-clipboard/clipboard';
import Device from '../util/device';

const EXPIRE_TIME_MS = 60000;

interface ClipboardManagerType {
  getString(): Promise<string>;
  setString(string: string | null): Promise<void>;
  expireTime: ReturnType<typeof setTimeout> | null;
  setStringExpire(string: string): Promise<void>;
}

const ClipboardManager: ClipboardManagerType = {
  async getString() {
    return await Clipboard.getString();
  },
  async setString(string: string | null) {
    // TODO(ts-migration): some callers pass nullable values; kept unchanged from the JS implementation
    await Clipboard.setString(string as string);
  },
  expireTime: null,
  async setStringExpire(string: string) {
    if (Device.isIos()) {
      await Clipboard.setStringExpire(string);
    } else {
      await this.setString(string);
      if (this.expireTime) {
        clearTimeout(this.expireTime);
      }
      this.expireTime = setTimeout(async () => {
        const string = await this.getString();

        if (!string) return;

        await Clipboard.clearString();
      }, EXPIRE_TIME_MS);
    }
  },
};

export default ClipboardManager;
