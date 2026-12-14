/**
 * CAS (Computer Algebra System) Checking Module
 * Verifies algebraic equivalence of mathematical expressions.
 * 
 * Approach: Numeric equivalence testing
 * - Parse expressions into evaluable functions
 * - Evaluate at multiple random variable assignments
 * - Compare results with tolerance
 * 
 * This handles:
 * - Algebraic identities (x^2-1 = (x-1)(x+1))
 * - Radical simplification (sqrt(8) = 2*sqrt(2))
 * - Trigonometric identities
 * - Polynomial equivalence
 * - Rational function equivalence
 */

const CAS = {
  // Tolerance for floating point comparison
  EPSILON: 1e-9,
  
  // Number of random test points
  NUM_TEST_POINTS: 5,
  
  // Random range for test values
  RANDOM_RANGE: 10,
  
  /**
   * Parse a math expression into an evaluable function
   * Handles: +, -, *, /, ^, sqrt, cbrt, sin, cos, tan, pi, e, log, ln, abs
   */
  parseExpression(expr) {
    // Normalize the expression
    let normalized = expr
      .replace(/\s+/g, '')
      .replace(/\\sqrt\{([^{}]+)\}/g, 'sqrt($1)')
      .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1)/($2)')
      .replace(/\\cdot/g, '*')
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/π/g, 'pi')
      .replace(/√/g, 'sqrt')
      .replace(/∛/g, 'cbrt')
      .replace(/≤/g, '<=')
      .replace(/≥/g, '>=')
      .replace(/[−–]/g, '-')
      .replace(/\\/g, '')
      .replace(/[{}]/g, '');
    
    // Convert to JavaScript math function
    let jsExpr = normalized
      .replace(/\^/g, '**')
      .replace(/sqrt\(/g, 'Math.sqrt(')
      .replace(/cbrt\(/g, 'Math.cbrt(')
      .replace(/sin\(/g, 'Math.sin(')
      .replace(/cos\(/g, 'Math.cos(')
      .replace(/tan\(/g, 'Math.tan(')
      .replace(/asin\(/g, 'Math.asin(')
      .replace(/acos\(/g, 'Math.acos(')
      .replace(/atan\(/g, 'Math.atan(')
      .replace(/log\(/g, 'Math.log10(')
      .replace(/ln\(/g, 'Math.log(')
      .replace(/abs\(/g, 'Math.abs(')
      .replace(/pi/g, 'Math.PI')
      .replace(/(?<![a-zA-Z])e(?![a-zA-Z0-9])/g, 'Math.E');
    
    return jsExpr;
  },
  
  /**
   * Evaluate an expression with given variable values
   */
  evaluate(expr, vars = {}) {
    try {
      let jsExpr = this.parseExpression(expr);
      
      // Replace variables with values
      for (const [varName, value] of Object.entries(vars)) {
        jsExpr = jsExpr.replace(new RegExp(`(?<![a-zA-Z])${varName}(?![a-zA-Z0-9])`, 'g'), `(${value})`);
      }
      
      // Check for unbound variables (excluding Math functions)
      const cleaned = jsExpr
        .replace(/Math\./g, '')
        .replace(/sqrt/g, '')
        .replace(/cbrt/g, '')
        .replace(/sin/g, '')
        .replace(/cos/g, '')
        .replace(/tan/g, '')
        .replace(/asin/g, '')
        .replace(/acos/g, '')
        .replace(/atan/g, '')
        .replace(/log/g, '')
        .replace(/abs/g, '')
        .replace(/PI/g, '')
        .replace(/E/g, '');
      if (/[a-zA-Z]/.test(cleaned)) {
        return null;
      }
      
      const result = eval(jsExpr);
      return isFinite(result) ? result : null;
    } catch (e) {
      return null;
    }
  },
  
  /**
   * Extract variables from an expression
   */
  extractVariables(expr) {
    const vars = new Set();
    const matches = expr.match(/(?<![a-zA-Z])[a-zA-Z](?![a-zA-Z0-9])/g);
    if (matches) {
      matches.forEach(v => {
        if (!['e', 'i'].includes(v)) {
          vars.add(v);
        }
      });
    }
    return [...vars];
  },
  
  /**
   * Generate random test values for variables
   */
  generateTestValues(variables) {
    const testValues = [];
    for (let i = 0; i < this.NUM_TEST_POINTS; i++) {
      const values = {};
      variables.forEach(v => {
        // Generate non-zero, non-special values
        let val;
        do {
          val = (Math.random() * 2 - 1) * this.RANDOM_RANGE;
        } while (Math.abs(val) < 0.1 || Math.abs(val - Math.PI) < 0.1);
        values[v] = val;
      });
      testValues.push(values);
    }
    return testValues;
  },
  
  /**
   * Check if two expressions are algebraically equivalent
   */
  areEquivalent(expr1, expr2) {
    // First try direct string comparison after normalization
    const norm1 = this.normalizeForComparison(expr1);
    const norm2 = this.normalizeForComparison(expr2);
    
    if (norm1 === norm2) {
      return true;
    }
    
    // Extract variables from both expressions
    const vars1 = this.extractVariables(expr1);
    const vars2 = this.extractVariables(expr2);
    const allVars = [...new Set([...vars1, ...vars2])];
    
    // If no variables, try numeric evaluation
    if (allVars.length === 0) {
      const val1 = this.evaluate(expr1);
      const val2 = this.evaluate(expr2);
      
      if (val1 !== null && val2 !== null) {
        return Math.abs(val1 - val2) < this.EPSILON;
      }
      return false;
    }
    
    // Generate test values
    const testValues = this.generateTestValues(allVars);
    
    // Test at multiple points
    let allMatch = true;
    for (const vars of testValues) {
      const val1 = this.evaluate(expr1, vars);
      const val2 = this.evaluate(expr2, vars);
      
      if (val1 === null || val2 === null) {
        continue;
      }
      
      if (Math.abs(val1 - val2) > this.EPSILON) {
        allMatch = false;
        break;
      }
    }
    
    return allMatch;
  },
  
  /**
   * Normalize expression for direct string comparison
   */
  normalizeForComparison(expr) {
    return expr
      .toLowerCase()
      .replace(/\s+/g, '')
      .replace(/\\sqrt\{([^{}]+)\}/g, 'sqrt($1)')
      .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1)/($2)')
      .replace(/\\cdot/g, '*')
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/π/g, 'pi')
      .replace(/√/g, 'sqrt')
      .replace(/∛/g, 'cbrt')
      .replace(/\\/g, '')
      .replace(/[{}]/g, '')
      .replace(/\^/g, '**')
      .replace(/(?<![a-zA-Z])e(?![a-zA-Z0-9])/g, 'Math.E');
  },
  
  /**
   * Enhanced answer matching with CAS checking
   */
  matchWithCAS(userAns, storedAns) {
    // First try the standard matchAns
    if (window.matchAns && window.matchAns(userAns, storedAns)) {
      return true;
    }
    
    // Try CAS equivalence check
    const alts = storedAns.split('|');
    for (const alt of alts) {
      if (this.areEquivalent(userAns, alt)) {
        return true;
      }
    }
    
    return false;
  }
};

// Make CAS available globally (browser) or export for Node.js
if (typeof window !== 'undefined') {
  window.CAS = CAS;
}
if (typeof module !== 'undefined') {
  module.exports = CAS;
}