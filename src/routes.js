import express from 'express';

import { showHomePage } from './controllers/index.js';
import { showOrganizationsPage } from './controllers/organizations.js';
import { showProjectsPage } from './controllers/projects.js';
import { showCategoriesPage } from './controllers/categories.js';
import { testErrorPage } from './controllers/errors.js';
import { showOrganizationDetailsPage } from './controllers/organizations.js';
import { showProjectDetailsPage, showNewProjectForm, processNewProjectForm, projectValidation, showEditProjectForm, processEditProjectForm } from './controllers/projects.js';
import { showCategoryDetailsPage } from './controllers/categories.js';
import { showNewOrganizationForm, processNewOrganizationForm, organizationValidation, showEditOrganizationForm, processEditOrganizationForm } from './controllers/organizations.js';
import { showNewCategoryForm, processNewCategoryForm, categoryValidation, showAssignCategoriesForm, processAssignCategoriesForm , showEditCategoryForm, processEditCategoryForm } from './controllers/categories.js';
import { showUserRegistrationForm, processUserRegistrationForm, showLoginForm, processLoginForm, processLogout, requireLogin, showDashboard, showUsersListPage, requireRole } from './controllers/users.js';

const router = express.Router();

router.get('/', showHomePage);
router.get('/organizations', showOrganizationsPage);
router.get('/projects', showProjectsPage);
router.get('/categories', showCategoriesPage);
// Route for organization details page
router.get('/organization/:id', showOrganizationDetailsPage);
// Route for project details page
router.get('/project/:id', showProjectDetailsPage);
// Route for category details page
router.get('/category/:id', showCategoryDetailsPage);

// Route for new organization page
router.get('/new-organization', requireRole('admin'), showNewOrganizationForm);
// Route for new category page
router.get('/new-category', requireRole('admin') , showNewCategoryForm);


// Route to handle new organization form submission
router.post('/new-organization', requireRole('admin') , organizationValidation, processNewOrganizationForm);
// Route to handle new category form submission
router.post('/new-category', requireRole('admin') , categoryValidation, processNewCategoryForm);

// error-handling routes
router.get('/test-error', testErrorPage);

// Route to display the edit organization form
router.get('/edit-organization/:id', requireRole('admin') , showEditOrganizationForm);
// Route to display the edit category form
router.get('/edit-category/:id', requireRole('admin') , showEditCategoryForm);


// Route to handle the edit organization form submission
router.post('/edit-organization/:id', requireRole('admin') , organizationValidation, processEditOrganizationForm);
// Route to handle the edit category form submission
router.post('/edit-category/:id', requireRole('admin') , categoryValidation, processEditCategoryForm);

// Route for new project page
router.get('/new-project', requireRole('admin') , showNewProjectForm);
// Route to handle new project form submission
router.post('/new-project', requireRole('admin') , projectValidation, processNewProjectForm);

// Routes to handle the assign categories to project form
router.get('/assign-categories/:projectId', showAssignCategoriesForm);
router.post('/assign-categories/:projectId', processAssignCategoriesForm);

// Route to display the edit project form
router.get('/edit-project/:id', requireRole('admin'), showEditProjectForm);
router.post('/edit-project/:id', requireRole('admin'), projectValidation, processEditProjectForm);

// Route to handle the edit project form submission
router.post('/edit-project/:id', requireRole('admin'), projectValidation, processEditProjectForm);

// User registration routes
router.get('/register', showUserRegistrationForm);
router.post('/register', processUserRegistrationForm);

// User login routes
router.get('/login', showLoginForm);
router.post('/login', processLoginForm);
router.get('/logout', processLogout);

// Protected dashboard route
router.get('/dashboard', requireLogin, showDashboard);

// Protected dashboard route
router.get('/users-list', requireRole('admin'), showUsersListPage);
export default router;