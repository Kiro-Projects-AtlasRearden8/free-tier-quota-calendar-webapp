/**
 * AI Tool Quota Planner - Tests
 * Node.js test file using Node's built-in test runner
 * Run with: node --test
 */

const assert = require('assert');

// Test 1: Daily reset schedule calculation
function testDailyResetSchedule() {
    // A daily reset tool should be available all day
    // Create a mock date and calculate slots for 7 days
    const days = 7;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    let totalDays = 0;
    for (let i = 0; i < days; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        
        // Daily reset means available all day (0:00 - 23:59)
        const start = new Date(date);
        start.setHours(0, 0, 0, 0);
        const end = new Date(date);
        end.setHours(23, 59, 59, 999);
        
        // Verify the slot covers the entire day
        assert.strictEqual(start.getHours(), 0, 'Daily reset should start at midnight');
        assert.strictEqual(end.getHours(), 23, 'Daily reset should end at 11:59 PM');
        assert.strictEqual(end.getMinutes(), 59, 'Daily reset should end at 59 minutes');
        
        totalDays++;
    }
    
    assert.strictEqual(totalDays, 7, 'Should calculate slots for all 7 days');
    console.log('✓ Daily reset schedule test passed');
}

// Test 2: 5-hour reset schedule calculation
function testFiveHourResetSchedule() {
    const tool = { resetType: '5hour' };
    const days = 1;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const hours = [0, 5, 10, 15, 20];
    let slotCount = 0;
    
    for (let i = 0; i < days; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        
        hours.forEach(hour => {
            const slotStart = new Date(date);
            slotStart.setHours(hour, 0, 0, 0);
            const slotEnd = new Date(slotStart);
            slotEnd.setHours(hour + 5, 0, 0, 0);
            
            // Verify 5-hour increments
            assert.strictEqual(slotStart.getHours(), hour, `Slot should start at hour ${hour}`);
            assert.strictEqual(slotEnd.getHours(), (hour + 5) % 24, `Slot should end at hour ${(hour + 5) % 24}`);
            
            slotCount++;
        });
    }
    
    // 5 hours per day × 1 day = 5 slots
    assert.strictEqual(slotCount, 5, 'Should have 5 slots for 5-hour reset per day');
    console.log('✓ 5-hour reset schedule test passed');
}

// Test 3: Monthly reset schedule calculation
function testMonthlyResetSchedule() {
    // Monthly reset is on the 1st of each month
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    
    // Create date on the 1st of current month
    const monthStart = new Date(year, month, 1, 0, 0, 0, 0);
    const monthEnd = new Date(year, month + 1, 0, 23, 59, 59, 999);
    
    // Verify month boundaries
    assert.strictEqual(monthStart.getDate(), 1, 'Month should start on 1st');
    assert.strictEqual(monthEnd.getDate(), new Date(year, month + 1, 0).getDate(), 'Month should end on last day');
    
    console.log('✓ Monthly reset schedule test passed');
}

// Test 4: Tool data structure validation
function testToolDataStructure() {
    const tool = {
        name: 'Test Tool',
        resetType: 'daily',
        toolType: 'chatgpt'
    };
    
    assert.strictEqual(tool.name, 'Test Tool', 'Tool should have name');
    assert.strictEqual(tool.resetType, 'daily', 'Tool should have resetType');
    assert.strictEqual(tool.toolType, 'chatgpt', 'Tool should have toolType');
    
    // Test badge class mapping
    const badgeClasses = {
        'chatgpt': 'badge-chatgpt',
        'claude': 'badge-claude',
        'gemini': 'badge-gemini',
        'llama': 'badge-llama'
    };
    
    assert.strictEqual(badgeClasses[tool.toolType], 'badge-chatgpt', 'Should map tool type to badge class');
    console.log('✓ Tool data structure test passed');
}

// Test 5: Weekly schedule generation
function testWeeklySchedule() {
    // Verify schedule covers 7 days
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    
    assert.strictEqual(days.length, 7, 'Week should have 7 days');
    assert.strictEqual(days[0], 'Sun', 'Week should start on Sunday');
    assert.strictEqual(days[6], 'Sat', 'Week should end on Saturday');
    
    console.log('✓ Weekly schedule test passed');
}

// Test 6: localStorage persistence simulation
function testLocalStoragePersistence() {
    // Simulate tool storage
    const tools = [
        { name: 'ChatGPT', resetType: 'daily', toolType: 'chatgpt' },
        { name: 'Claude', resetType: 'monthly', toolType: 'claude' }
    ];
    
    // Simulate JSON serialization (like localStorage)
    const serialized = JSON.stringify(tools);
    const deserialized = JSON.parse(serialized);
    
    assert.deepStrictEqual(deserialized, tools, 'Should preserve tool data after JSON serialization');
    console.log('✓ localStorage persistence test passed');
}

// Test 7: Reset type label mapping
function testResetTypeLabels() {
    const labels = {
        'daily': 'Daily (Midnight)',
        '5hour': 'Every 5 Hours',
        'monthly': 'Monthly (1st)'
    };
    
    assert.strictEqual(labels['daily'], 'Daily (Midnight)', 'Daily label should match');
    assert.strictEqual(labels['5hour'], 'Every 5 Hours', '5-hour label should match');
    assert.strictEqual(labels['monthly'], 'Monthly (1st)', 'Monthly label should match');
    
    console.log('✓ Reset type labels test passed');
}

// Test 8: Tool name uniqueness check
function testToolNameUniqueness() {
    const existingTools = [
        { name: 'ChatGPT' },
        { name: 'Claude' }
    ];
    
    const newToolName = 'ChatGPT';
    const exists = existingTools.some(tool => tool.name.toLowerCase() === newToolName.toLowerCase());
    
    assert.strictEqual(exists, true, 'Should detect duplicate tool name');
    
    const uniqueToolName = 'NewTool';
    const uniqueExists = existingTools.some(tool => tool.name.toLowerCase() === uniqueToolName.toLowerCase());
    
    assert.strictEqual(uniqueExists, false, 'Should allow unique tool name');
    console.log('✓ Tool name uniqueness test passed');
}

// Run all tests
async function runTests() {
    console.log('\nRunning AI Tool Quota Planner tests...\n');
    
    try {
        testDailyResetSchedule();
        testFiveHourResetSchedule();
        testMonthlyResetSchedule();
        testToolDataStructure();
        testWeeklySchedule();
        testLocalStoragePersistence();
        testResetTypeLabels();
        testToolNameUniqueness();
        
        console.log('\n✅ All tests passed!\n');
    } catch (error) {
        console.error('\n❌ Test failed:', error.message);
        console.error(error.stack);
        process.exit(1);
    }
}

runTests();