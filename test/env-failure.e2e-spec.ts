describe('startup with invalid environment', () => {
  const original = process.env.PORT;

  afterEach(() => {
    if (original === undefined) delete process.env.PORT;
    else process.env.PORT = original;
    vi.resetModules();
  });

  it('refuses to boot and names the offending variable', async () => {
    process.env.PORT = 'not-a-number';
    vi.resetModules();

    const { createApp } = await import('./../src/app.factory.js');

    await expect(createApp()).rejects.toThrow(/PORT/);
  });
});
