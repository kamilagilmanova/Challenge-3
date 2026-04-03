const workerA = {
  name: "Артём",
  position: 0,
  range: 7,
};

const workerB = {
  name: "Лена",
  position: 12,
  range: 5,
};

function calculatePaintedPosts(a, b) {
  const startA = a.position - a.range;
  const endA = a.position + a.range;
  const startB = b.position - b.range;
  const endB = b.position + b.range;

  const countA = endA - startA + 1;
  const countB = endB - startB + 1;

  const overlapStart = Math.max(startA, startB);
  const overlapEnd = Math.min(endA, endB);

  let total;
  let overlapCount = 0;

  if (overlapStart <= overlapEnd) {
    overlapCount = overlapEnd - overlapStart + 1;
    total = countA + countB - overlapCount;
  } else {
    total = countA + countB;
  }

  console.log(`${a.name}: от ${startA} до ${endA}`);
  console.log(`${b.name}: от ${startB} до ${endB}`);

  if (overlapStart <= overlapEnd) {
    const unionMin = Math.min(startA, startB);
    const unionMax = Math.max(endA, endB);
    console.log(`Объединение: [${unionMin} ... ${unionMax}]`);
  }

  console.log(`Общее количество покрашенных столбов: ${total}`);
  return total;
}

calculatePaintedPosts(workerA, workerB);
