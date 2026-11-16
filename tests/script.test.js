const {
  createPerson,
  getProperty,
  createDynamicObject,
  updateUserProfile,
  removeSecretProperty,
  hasProperty,
  areSameReference,
  cloneAndUpdateAge,
  mergeConfigs,
  swapPropertyValues
} = require('../src/script');

describe('Task 5.1: createPerson', () => {
  test('creates a person object with given properties and default isStudent: true', () => {
    expect(createPerson('Olena', 20, 'Lviv')).toEqual({
      name: 'Olena',
      age: 20,
      city: 'Lviv',
      isStudent: true
    });
  });

  test('creates another person object with different values', () => {
    expect(createPerson('Taras', 22, 'Kyiv')).toEqual({
      name: 'Taras',
      age: 22,
      city: 'Kyiv',
      isStudent: true
    });
  });
});

describe('Task 5.2: getProperty', () => {
  test('returns property value for existing string property', () => {
    const user = { name: 'Ivan', role: 'student' };
    expect(getProperty(user, 'name')).toBe('Ivan');
  });

  test('returns property value when key contains spaces', () => {
    const data = { 'first name': 'Andriy', 'user age': 19 };
    expect(getProperty(data, 'first name')).toBe('Andriy');
  });

  test('returns 0 when property value is 0 (falsy number)', () => {
    const stats = { score: 0, lives: 3 };
    expect(getProperty(stats, 'score')).toBe(0);
  });

  test('returns false when property value is false (falsy boolean)', () => {
    const settings = { darkMode: false };
    expect(getProperty(settings, 'darkMode')).toBe(false);
  });

  test('returns empty string "" when property value is ""', () => {
    const profile = { bio: '' };
    expect(getProperty(profile, 'bio')).toBe('');
  });

  test('returns "Not found" when property does not exist', () => {
    const user = { name: 'Ivan' };
    expect(getProperty(user, 'email')).toBe('Not found');
  });
});

describe('Task 5.3: createDynamicObject', () => {
  test('creates an object with computed key "theme" and value "dark"', () => {
    expect(createDynamicObject('theme', 'dark')).toEqual({ theme: 'dark' });
  });

  test('creates an object with computed key "level" and numeric value 5', () => {
    expect(createDynamicObject('level', 5)).toEqual({ level: 5 });
  });

  test('creates an object with key containing spaces', () => {
    expect(createDynamicObject('favorite language', 'JavaScript')).toEqual({
      'favorite language': 'JavaScript'
    });
  });
});

describe('Task 5.4: updateUserProfile', () => {
  test('updates age, sets city, and adds isUpdated: true', () => {
    const user = { name: 'Max', age: 18 };
    const result = updateUserProfile(user, 19, 'Kyiv');
    expect(result).toEqual({
      name: 'Max',
      age: 19,
      city: 'Kyiv',
      isUpdated: true
    });
  });

  test('mutates and returns the exact same object reference', () => {
    const user = { name: 'Sofia', age: 21, city: 'Odesa' };
    const result = updateUserProfile(user, 22, 'Kharkiv');
    expect(result).toBe(user);
  });

  test('updates properties directly on the original object', () => {
    const user = { name: 'Sofia', age: 21, city: 'Odesa' };
    updateUserProfile(user, 22, 'Kharkiv');
    expect(user.age).toBe(22);
    expect(user.city).toBe('Kharkiv');
    expect(user.isUpdated).toBe(true);
  });
});

describe('Task 5.5: removeSecretProperty', () => {
  test('deletes the specified property from the object', () => {
    const account = { login: 'admin', password: '123', role: 'superuser' };
    const result = removeSecretProperty(account, 'password');
    expect(result).toEqual({ login: 'admin', role: 'superuser' });
  });

  test('removes the key completely so "in" operator returns false', () => {
    const account = { login: 'admin', password: '123' };
    removeSecretProperty(account, 'password');
    expect('password' in account).toBe(false);
  });

  test('returns the same object reference after deletion', () => {
    const obj = { a: 1, b: 2 };
    const result = removeSecretProperty(obj, 'b');
    expect(result).toBe(obj);
  });

  test('handles deleting a non-existent property gracefully', () => {
    const obj = { a: 1 };
    expect(removeSecretProperty(obj, 'nonExistent')).toEqual({ a: 1 });
  });
});

describe('Task 5.6: hasProperty', () => {
  test('returns true when property exists with a truthy value', () => {
    expect(hasProperty({ a: 1, b: 2 }, 'a')).toBe(true);
  });

  test('returns true when property exists with value undefined', () => {
    expect(hasProperty({ a: 1, b: undefined }, 'b')).toBe(true);
  });

  test('returns true when property exists with value null', () => {
    expect(hasProperty({ a: null }, 'a')).toBe(true);
  });

  test('returns false when property does not exist in object', () => {
    expect(hasProperty({ a: 1 }, 'c')).toBe(false);
  });
});

describe('Task 5.7: areSameReference', () => {
  test('returns true when both variables point to the exact same object', () => {
    const objA = { x: 10, y: 20 };
    const objB = objA;
    expect(areSameReference(objA, objB)).toBe(true);
  });

  test('returns false for two separate objects with identical properties and values', () => {
    const objA = { x: 10, y: 20 };
    const objB = { x: 10, y: 20 };
    expect(areSameReference(objA, objB)).toBe(false);
  });

  test('returns false when comparing an object with its shallow clone', () => {
    const original = { a: 1 };
    const clone = { ...original };
    expect(areSameReference(original, clone)).toBe(false);
  });
});

describe('Task 5.8: cloneAndUpdateAge', () => {
  test('returns a new object with updated age and preserved other properties', () => {
    const user = { name: 'Anna', age: 20, city: 'Lviv' };
    const updated = cloneAndUpdateAge(user, 21);
    expect(updated).toEqual({ name: 'Anna', age: 21, city: 'Lviv' });
  });

  test('does NOT mutate the original user object', () => {
    const user = { name: 'Anna', age: 20, city: 'Lviv' };
    cloneAndUpdateAge(user, 25);
    expect(user.age).toBe(20);
  });

  test('returns a different object reference than the original', () => {
    const user = { name: 'Bohdan', age: 30 };
    const updated = cloneAndUpdateAge(user, 31);
    expect(updated).not.toBe(user);
  });
});

describe('Task 5.9: mergeConfigs', () => {
  test('merges non-overlapping properties from both configs', () => {
    const defaults = { sound: true, volume: 80 };
    const custom = { theme: 'dark' };
    expect(mergeConfigs(defaults, custom)).toEqual({
      sound: true,
      volume: 80,
      theme: 'dark'
    });
  });

  test('overwrites default properties with customConfig properties on key collision', () => {
    const defaults = { theme: 'light', notifications: true, lang: 'en' };
    const custom = { theme: 'dark', lang: 'uk' };
    expect(mergeConfigs(defaults, custom)).toEqual({
      theme: 'dark',
      notifications: true,
      lang: 'uk'
    });
  });

  test('does NOT mutate defaultConfig', () => {
    const defaults = { theme: 'light', fontSize: 14 };
    const custom = { theme: 'dark' };
    mergeConfigs(defaults, custom);
    expect(defaults).toEqual({ theme: 'light', fontSize: 14 });
  });

  test('returns a new object reference distinct from both input objects', () => {
    const defaults = { theme: 'light' };
    const custom = { lang: 'uk' };
    const merged = mergeConfigs(defaults, custom);
    expect(merged).not.toBe(defaults);
    expect(merged).not.toBe(custom);
  });
});

describe('Task 5.10: swapPropertyValues', () => {
  test('swaps values of two properties in the object', () => {
    const pair = { first: 'A', second: 'B' };
    expect(swapPropertyValues(pair, 'first', 'second')).toEqual({
      first: 'B',
      second: 'A'
    });
  });

  test('swaps numeric values while keeping other properties intact', () => {
    const coords = { x: 10, y: 99, z: 5 };
    expect(swapPropertyValues(coords, 'x', 'y')).toEqual({
      x: 99,
      y: 10,
      z: 5
    });
  });

  test('mutates and returns the exact same object reference', () => {
    const obj = { left: 1, right: 2 };
    const result = swapPropertyValues(obj, 'left', 'right');
    expect(result).toBe(obj);
  });
});
