const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize(
  process.env.MYSQL_DATABASE || 'portfolio_sql',
  process.env.MYSQL_USER || 'root',
  process.env.MYSQL_PASSWORD || '',
  { host: process.env.MYSQL_HOST || 'localhost', dialect: 'mysql', logging: false }
);

const Category = sequelize.define('Category', {
  name: { type: DataTypes.STRING(100), allowNull: false, unique: true }
}, { tableName: 'orm_categories' });

const Project = sequelize.define('Project', {
  title: { type: DataTypes.STRING(150), allowNull: false },
  description: { type: DataTypes.TEXT },
  budget: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 }
}, { tableName: 'orm_projects' });

const Tag = sequelize.define('Tag', {
  name: { type: DataTypes.STRING(50), allowNull: false, unique: true }
}, { tableName: 'orm_tags' });

// Связь 1:N (у обеих сторон одинаковый foreignKey)
Category.hasMany(Project, { foreignKey: 'categoryId', onDelete: 'CASCADE' });
Project.belongsTo(Category, { foreignKey: 'categoryId' });

// Связь M:N через промежуточную таблицу ProjectTags
Project.belongsToMany(Tag, { through: 'ProjectTags', foreignKey: 'projectId', otherKey: 'tagId' });
Tag.belongsToMany(Project, { through: 'ProjectTags', foreignKey: 'tagId', otherKey: 'projectId' });

module.exports = { sequelize, Category, Project, Tag };