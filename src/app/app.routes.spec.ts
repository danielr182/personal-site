import { routes } from './app.routes';
import { HomeComponent } from './pages/home/home.component';

describe('routes', () => {
  it('should show the home page at the root', () => {
    expect(routes.find((route) => route.path === '')?.component).toBe(HomeComponent);
  });

  it('should redirect unknown urls to the root', () => {
    expect(routes.find((route) => route.path === '**')?.redirectTo).toBe('');
  });
});
