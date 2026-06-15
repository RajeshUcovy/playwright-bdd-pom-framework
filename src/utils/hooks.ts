import {
  Before,
  After,
  BeforeAll,
  AfterAll
} from '@cucumber/cucumber';

Before(async function () {
  console.log('Starting Scenario');
});

After(async function () {
  console.log('Scenario Completed');
});

BeforeAll(async () => {
  console.log('Execution Started');
});

AfterAll(async () => {
  console.log('Execution Finished');
});