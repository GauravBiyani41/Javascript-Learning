let a = null;
let result = a ?? 100;
console.log("value of the result is ",a);
console.log("value of the result is ",result);
console.log("nullish coalescing assignment ",null ??200);
console.log(null ?? undefined ?? 10);
console.log(null?? NaN  ?? undefined);
console.log(null ?? undefined ?? null ?? false);
console.log("result ", null ?? 0 ?? false?? undefined)
console.log(null || undefined || false || 0);
console.log(null && undefined && NaN && 0)
console.log(NaN && undefined && NaN && 0)