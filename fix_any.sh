sed -i 's/migrate: (persistedState: any, version: number)/migrate: (persistedState: unknown, version: number)/' src/store/cartStore.ts
