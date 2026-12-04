interface LegacyAddressBookEntry {
  chainId: number | string;
  [key: string]: unknown;
}

type MigratedAddressBook = Record<
  string,
  Record<string, LegacyAddressBookEntry>
>;

interface MigrationState {
  engine: {
    backgroundState: {
      AddressBookController: {
        addressBook:
          | Record<string, LegacyAddressBookEntry>
          | MigratedAddressBook;
      };
    };
  };
}

/**
 * Needed after https://github.com/MetaMask/controllers/pull/152
 *
 **/
export default function migrate(persistedState: unknown) {
  const state = persistedState as MigrationState;
  const addressBook = state.engine.backgroundState.AddressBookController
    .addressBook as Record<string, LegacyAddressBookEntry>;
  const migratedAddressBook: MigratedAddressBook = {};
  Object.keys(addressBook).forEach((address) => {
    const chainId = addressBook[address].chainId.toString();
    migratedAddressBook[chainId]
      ? (migratedAddressBook[chainId] = {
          ...migratedAddressBook[chainId],
          [address]: addressBook[address],
        })
      : (migratedAddressBook[chainId] = { [address]: addressBook[address] });
  });
  state.engine.backgroundState.AddressBookController.addressBook =
    migratedAddressBook;
  return state;
}
