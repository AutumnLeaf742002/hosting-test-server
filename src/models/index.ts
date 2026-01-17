import User from "./User.model";
import Product from "./Product.model";

const models = {
    User,
    Product,
};

Object.values(models).forEach((model: any) => {
    if (model.associate) {
        model.associate(models);
    }
});

export { User, Product };
export default models;
