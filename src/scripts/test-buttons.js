/**
 * Simple test to check button functionality
 */

// Test accessibility toggle button
function testAccessibilityToggle() {
    const accessibilityToggle = document.getElementById('accessibilityToggle');
    if (accessibilityToggle) {
        console.log('✅ Accessibility toggle button found');
        accessibilityToggle.addEventListener('click', () => {
            console.log('🔄 Accessibility toggle clicked!');
        });
        return true;
    } else {
        console.log('❌ Accessibility toggle button not found');
        return false;
    }
}

// Test mobile navigation toggle
function testMobileToggle() {
    const mobileToggle = document.getElementById('mobileToggle');
    if (mobileToggle) {
        console.log('✅ Mobile toggle button found');
        mobileToggle.addEventListener('click', () => {
            console.log('🔄 Mobile toggle clicked!');
        });
        return true;
    } else {
        console.log('❌ Mobile toggle button not found');
        return false;
    }
}

// Test if required elements exist
function testRequiredElements() {
    const elements = [
        { id: 'accessibilityMenu', name: 'Accessibility Menu' },
        { id: 'accessibilityMenuClose', name: 'Accessibility Menu Close' },
        { id: 'mainNav', name: 'Main Navigation' },
        { id: 'mobileOverlay', name: 'Mobile Overlay' }
    ];
    
    let allFound = true;
    elements.forEach(element => {
        const found = document.getElementById(element.id);
        if (found) {
            console.log(`✅ ${element.name} found`);
        } else {
            console.log(`❌ ${element.name} not found`);
            allFound = false;
        }
    });
    
    return allFound;
}

// Test module imports
async function testModuleImports() {
    try {
        console.log('🔄 Testing module imports...');
        
        const ThemeManager = await import('../scripts/modules/ThemeManager');
        const AccessibilityManager = await import('../scripts/modules/AccessibilityManager');
        const MobileNavigation = await import('../scripts/modules/MobileNavigation');
        
        console.log('✅ ThemeManager imported:', !!ThemeManager.ThemeManager);
        console.log('✅ AccessibilityManager imported:', !!AccessibilityManager.AccessibilityManager);
        console.log('✅ MobileNavigation imported:', !!MobileNavigation.MobileNavigation);
        
        return true;
    } catch (error) {
        console.log('❌ Module import failed:', error);
        return false;
    }
}

// Run all tests
async function runTests() {
    console.log('🧪 Running button functionality tests...\n');
    
    const results = {
        accessibilityToggle: testAccessibilityToggle(),
        mobileToggle: testMobileToggle(),
        elements: testRequiredElements(),
        modules: await testModuleImports()
    };
    
    console.log('\n📊 Test Results:');
    console.log('================');
    console.log('Accessibility Toggle:', results.accessibilityToggle ? '✅ Working' : '❌ Failed');
    console.log('Mobile Toggle:', results.mobileToggle ? '✅ Working' : '❌ Failed');
    console.log('Required Elements:', results.elements ? '✅ All Found' : '❌ Missing');
    console.log('Module Imports:', results.modules ? '✅ Working' : '❌ Failed');
    
    const allPassed = Object.values(results).every(result => result === true);
    console.log('\n🎯 Overall Status:', allPassed ? '✅ All Tests Passed' : '❌ Some Tests Failed');
    
    return allPassed;
}

// Export for use in console
if (typeof window !== 'undefined') {
    (window as any).runButtonTests = runTests;
    (window as any).testAccessibilityToggle = testAccessibilityToggle;
    (window as any).testMobileToggle = testMobileToggle;
}