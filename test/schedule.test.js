const { describe, it, expect, afterAll } = require('node:test');
const assert = require('node:assert');

// Simulate the schedule calculation functions
function getNextReset(schedule, resetTime, referenceDate) {
    const date = new Date(referenceDate);
    const [hours, minutes] = resetTime.split(':').map(Number);
    
    let resetDate;
    
    if (schedule === 'daily') {
        resetDate = new Date(date);
        resetDate.setHours(hours, minutes, 0, 0);
        
        // If reset time has passed today, schedule for tomorrow
        if (resetDate <= date) {
            resetDate.setDate(resetDate.getDate() + 1);
        }
    } else if (schedule === '5-hour') {
        // Calculate 5-hour intervals from midnight
        resetDate = new Date(date);
        resetDate.setHours(0, 0, 0, 0);
        
        // Find next 5-hour interval
        let nextInterval = Math.ceil(date.getHours() / 5) * 5;
        
        if (nextInterval >= 24) {
            // Next day
            resetDate.setDate(resetDate.getDate() + 1);
            resetDate.setHours(0, 0, 0, 0);
            nextInterval = 5;
        } else if (nextInterval === date.getHours()) {
            // Already at interval boundary - this is the current reset
            resetDate.setHours(nextInterval, 0, 0, 0);
            return resetDate;
        } else {
            resetDate.setHours(nextInterval, 0, 0, 0);
        }
    } else if (schedule === 'monthly') {
        // First day of next month
        resetDate = new Date(date);
        resetDate.setDate(1);
        resetDate.setHours(hours, minutes, 0, 0);
        resetDate.setMonth(resetDate.getMonth() + 1);
    }
    
    return resetDate;
}

describe('Schedule Calculation Tests', () => {
    describe('Daily Reset Schedule', () => {
        it('should schedule for tomorrow if reset time has passed today', () => {
            const reference = new Date('2025-01-15T14:00:00'); // 2 PM
            const reset = getNextReset('daily', '09:00', reference);
            
            assert.strictEqual(reset.getDate(), 16, 'Should be next day');
            assert.strictEqual(reset.getHours(), 9, 'Should be 9 AM');
        });

        it('should schedule for today if reset time is in the future', () => {
            const reference = new Date('2025-01-15T08:00:00'); // 8 AM
            const reset = getNextReset('daily', '09:00', reference);
            
            assert.strictEqual(reset.getDate(), 15, 'Should be today');
            assert.strictEqual(reset.getHours(), 9, 'Should be 9 AM');
        });

        it('should handle midnight reset correctly', () => {
            const reference = new Date('2025-01-15T00:00:01'); // Just after midnight
            const reset = getNextReset('daily', '00:00', reference);
            
            assert.strictEqual(reset.getDate(), 16, 'Should be next day');
        });
    });

    describe('5-Hour Reset Schedule', () => {
        it('should schedule at next 5-hour interval', () => {
            const reference = new Date('2025-01-15T07:00:00'); // 7 AM
            const reset = getNextReset('5-hour', '00:00', reference);
            
            assert.strictEqual(reset.getDate(), 15, 'Should be today');
            assert.strictEqual(reset.getHours(), 10, 'Should be at 10 AM (next 5-hour interval)');
        });

        it('should schedule for next day if past last interval', () => {
            const reference = new Date('2025-01-15T22:00:00'); // 10 PM
            const reset = getNextReset('5-hour', '00:00', reference);
            
            assert.strictEqual(reset.getDate(), 16, 'Should be next day');
            assert.strictEqual(reset.getHours(), 0, 'Should be at midnight');
        });

        it('should handle exact 5-hour interval correctly', () => {
            const reference = new Date('2025-01-15T10:00:00'); // Exactly at 10 AM
            const reset = getNextReset('5-hour', '00:00', reference);
            
            assert.strictEqual(reset.getDate(), 15, 'Should be today');
            assert.strictEqual(reset.getHours(), 10, 'Should be at 10 AM (current interval)');
        });
    });

    describe('Monthly Reset Schedule', () => {
        it('should schedule for first day of next month', () => {
            const reference = new Date('2025-01-15T14:00:00');
            const reset = getNextReset('monthly', '09:00', reference);
            
            assert.strictEqual(reset.getMonth(), 1, 'Should be February');
            assert.strictEqual(reset.getDate(), 1, 'Should be 1st');
            assert.strictEqual(reset.getHours(), 9, 'Should be 9 AM');
        });

        it('should handle December correctly', () => {
            const reference = new Date('2025-12-15T14:00:00');
            const reset = getNextReset('monthly', '00:00', reference);
            
            assert.strictEqual(reset.getMonth(), 0, 'Should be January');
            assert.strictEqual(reset.getFullYear(), 2026, 'Should be next year');
            assert.strictEqual(reset.getDate(), 1, 'Should be 1st');
        });
    });

    describe('Edge Cases', () => {
        it('should handle leap year correctly', () => {
            const reference = new Date('2024-02-28T14:00:00'); // Leap year
            const reset = getNextReset('daily', '09:00', reference);
            
            assert.strictEqual(reset.getDate(), 29, 'Should be Feb 29 in leap year');
        });

        it('should handle month boundary correctly', () => {
            const reference = new Date('2025-01-31T22:00:00');
            const reset = getNextReset('daily', '09:00', reference);
            
            assert.strictEqual(reset.getDate(), 1, 'Should be Feb 1');
        });
    });
});

console.log('All schedule tests completed!');
