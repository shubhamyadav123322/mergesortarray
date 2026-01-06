// Question - 1.
function marge(nums1, m, nums2, n) {
  let p1 = m - 1;
  let p2 = n - 1;
  for (let i = m + n - 1; i >= 0; i--) {
    if (p2 < 0) break;
    if (p1 >= 0 && nums1[p1] > nums2[p2]) {
      nums1[i] = nums1[p1];
      p1--;
    } else {
      nums1[i] = nums2[p2];
      p2--;
    }
  }
}

let nums1 = [2, 4, 6, 0, 0, 0];
let m = 3;
let nums2 = [1, 3, 5];
let n = 3;
marge(nums1, m, nums2, n);
console.log(nums1);

// Question. 2;

function marging(n1, a, n2, b) {
  let p3 = a - 1;
  let p4 = b - 1;
  for (let i = a + b - 1; i >= 0; i--) {
    if (p4 < 0) break;
    if (p3 >= 0 && n1[p3] > n2[p4]) {
      n1[i] = n1[p3];
      p3--;
    } else {
      n1[i] = n2[p4];
      p4--;
    }
  }
}
let n1 = [1, 5, 9, 0, 0];
let a = 3;
let n2 = [2, 3];
let b = 2;
marging(n1, a, n2, b);
console.log(n1);

// Question 3;
function marged(nums11, n11, nums12, n12) {
  let p21 = n11 - 1;
  let p22 = n12 - 1;
  for (let i = n11 + n12 - 1; i >= 0; i--) {
    if (p22 < 0) break;
    if (p21 >= 0 && nums11[p21] > nums12[p22]) {
      nums11[i] = nums11[p21];
      p21--;
    } else {
      nums11[i] = nums12[p22];
      p22--;
    }
  }
}
let nums11 = [4, 7, 8, 0, 0, 0];
let n11 = 3;
let nums12 = [1, 2, 9];
let n12 = 3;
marged(nums11, n11, nums12, n12);
console.log(nums11);

// Question: 4;

function margged(ber1, n41, ber2, n42) {
  let p41 = n41 - 1;
  let p42 = n42 - 1;
  for (let i = n41 + n42 - 1; i >= 0; i--) {
    if (p42 < 0) break;
    if (p41 >= 0 && ber1[p41] > ber2[p42]) {
      ber1[i] = ber1[p41];
      p41--;
    } else {
      ber1[i] = ber2[p42];
      p42--;
    }
  }
}
let ber1 = [0, 0, 0];
let n41 = 0;
let ber2 = [2, 4, 5];
let n42 = 3;
margged(ber1, n41, ber2, n42);
console.log(ber1);

// Question 5.

function addArray(number1, num1, number2, num2) {
  let q1 = num1 - 1;
  let q2 = num2 - 1;
  for (let i = num1 + num2 - 1; i >= 0; i--) {
    if (q2 < 0) break;
    if (q1 >= 0 && number1[q1] > number2[q2]) {
      number1[i] = number1[q1];
      q1--;
    } else {
      number1[i] = number2[q2];
      q2--;
    }
  }
}
let number1 = [3, 4, 5, 0, 0, 0];
let num1 = 3;
let number2 = [1, 2, 6];
let num2 = 3;
addArray(number1, num1, number2, num2);
console.log(number1);

// Question 6.
function matching(sub1, s, sub2, c) {
  let s1 = s - 1;
  let s2 = c - 1;
  for (let i = s + c - 1; i >= 0; i--) {
    if (s2 < 0) break;
    if (s1 >= 0 && sub1[s1] > sub2[s2]) {
      sub1[i] = sub1[s1];
      s1--;
    } else {
      sub1[i] = sub2[s2];
      s2--;
    }
  }
}
let sub1 = [-3, -1, 0, 0, 0];
let s = 2;
let sub2 = [-2, 2, 4];
let c = 3;
matching(sub1, s, sub2, c);
console.log(sub1);

// Question. 7;
function jerr(tom, t, jerry, j) {
  let v1 = t - 1;
  let v2 = j - 1;
  for (let i = t + j - 1; i >= 0; i--) {
    if (v2 < 0) break;
    if (v1 >= 0 && tom[v1] > jerry[v2]) {
      tom[i] = tom[v1];
      v1--;
    } else {
      tom[i] = jerry[v2];
      v2--;
    }
  }
}
let tom = [1, 1, 2, 0, 0, 0];
let t = 3;
let jerry = [1, 2, 3];
let j = 3;
jerr(tom, t, jerry, j);
console.log(tom);

// Question. 8;

function doomDay(day1, x1, noon, x2) {
  let z1 = x1 - 1;
  let z2 = x2 - 1;
  for (let i = x1 + x2 - 1; i >= 0; i--) {
    if (z2 < 0) break;
    if (z1 >= 0 && day1[z1] > noon[z2]) {
      day1[i] = day1[z1];
      z1--;
    } else {
      day1[i] = noon[z2];
      z2--;
    }
  }
}

let day1 = [5, 6, 7, 8, 0, 0, 0, 0];
let x1 = 4;
let noon = [1, 2, 3, 4];
let x2 = 4;
doomDay(day1, x1, noon, x2);
console.log(day1);

// Question. 9;

function avengers(steve, h, tony, g) {
  let ab = h - 1;
  let bc = g - 1;
  for (let i = h + g - 1; i >= 0; i--) {
    if (bc < 0) break;
    if (ab >= 0 && steve[ab] > tony[bc]) {
      steve[i] = steve[ab];
      ab--;
    } else {
      steve[i] = tony[bc];
      bc--;
    }
  }
}

let steve = [1, 3, 5, 7, 0, 0, 0];
let h = 4;
let tony = [2, 4, 6];
let g = 3;
avengers(steve, h, tony, g);
console.log(steve);

// Question. 10;

function bruce(aven, an, gers, am) {
  let sv = an - 1;
  let pp = am - 1;
  for (let i = an + am - 1; i >= 0; i--) {
    if (am < 0) break;
    if (an >= 0 && aven[sv] > gers[pp]) {
      aven[i] = aven[sv];
      sv--;
    } else {
      aven[i] = gers[pp];
      pp--;
    }
  }
}

let aven = [1, 2, 3];
let an = 3;
let gers = [];
let am = 0;
bruce(aven, an, gers, am);
console.log(aven);
