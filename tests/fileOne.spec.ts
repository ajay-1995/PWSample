import {test, expect } from '@playwright/test'
test('Assertions test.....', {tag: '@smokeTest'}, async({page}) =>{
    const val = 10
    expect(val).toBeGreaterThan(5)
})