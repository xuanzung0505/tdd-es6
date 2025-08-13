// load modules before testing
import { use } from "chai";
import chaiExclude from "chai-exclude";
import { fakeUsers } from "./fakeData";

require("dotenv").config();
use(chaiExclude);
