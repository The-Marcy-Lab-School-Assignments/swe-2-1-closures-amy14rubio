const makeIdFunc = () => {
  let counter = 1;
  return () => counter++;
};

const makePasswordChecker = (correctPassword) => {
  let counter = 0;
  return (guess) => {
    counter++;
    if (counter > 3) return "Account locked";
    return guess === correctPassword ? true : false;
  };
};

const makeMultiplier = (multiplier) => (arrNum) =>
  arrNum.map((num) => num * multiplier);

const makeFilterByLength = (maxLength) => (arrString) =>
  arrString.filter((string) => string.length <= maxLength);

const makeGradeTracker = () => {
  const grade = [];
  return {
    addGrade(newGrade) {
      if (newGrade < 0 || newGrade > 100) return false;
      grade.push(newGrade);
      return true;
    },
    getAverage() {
      const sum = grade.reduce((sum, num) => sum + num, 0);
      return grade.length ? sum / grade.length : 0;
    },
  };
};

const makeShoppingList = () => {
  const items = [];
  return {
    getItems() {
      return [...items];
    },
    addItem(item) {
      items.push(item);
      console.log(
        `${item} successfully added! Now you have ${items.length} item(s).`
      );
      return items.length;
    },
    removeItem(item) {
      const index = items.findIndex((el) => el === item);
      if (index !== -1) {
        items.splice(index, 1);
        console.log(
          `${item} successfully removed. You now have ${items.length} item(s).`
        );
        return true;
      }
      console.log(`${item} not found.`);
      return false;
    },
  };
};

module.exports = {
  makeIdFunc,
  makePasswordChecker,
  makeMultiplier,
  makeFilterByLength,
  makeGradeTracker,
  makeShoppingList,
};
