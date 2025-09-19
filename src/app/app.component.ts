import {Component, OnInit} from '@angular/core';
import { AuthService } from '@core/services/auth.service';
import {PrimeNGConfig} from 'primeng/api';
import { TranslateService } from '@ngx-translate/core';
import { LibWebCarroCompraService } from '@superflex/lib-web-carro-compra';
import { environment } from 'src/environments/environment';
import { CookieService } from 'ngx-cookie';

enum MenuOrientation {
    STATIC,
    OVERLAY
}
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
    menuMode = 'sidebar';

    darkMode = 'light';

    topbarTheme = 'light';

    menuTheme = 'light';

    inputStyle = 'outlined';

    ripple: boolean;

    activeTabIndex = -1;

    sidebarActive = false;

    sidebarClick: boolean;

    topbarItemClick: boolean;

    topbarMenuActive: boolean;

    activeTopbarItem: any;

    layoutMode: MenuOrientation = MenuOrientation.STATIC;

    constructor(
        private primengConfig: PrimeNGConfig,
        public authService: AuthService,
        private translate: TranslateService,
        private cookieService: CookieService,
        private carroService: LibWebCarroCompraService) {
            this.translate.addLangs(environment.multilenguajes);
            this.carroService.parametrizarUrlApi(environment.apiCommonSession);

            /**Se debe eliminar**/
            // this.cookieService.put('idUsuario', '1');
            // this.cookieService.put('nombreUsuario', 'test');
            //this.cookieService.put('token', 'eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiIxMDAzMzI4NCIsImF1dGgiOiIwMDswMDAyOzAwMDM7MDAwNDswMDA1OzAwMDY7MDAwODswMDQxOzAwNDI7MDA2MDswMDgwOzAwOTA7MDE7MDEwMTswMTAyOzAxMDM7MDEwNDswMTA1OzAxMDY7MDEwNzswMTA4OzAxMDk7MDExMDswMTEzOzAxMTQ7MDExNTswMjswMjAwOzAyMDE7MDIwMjswMjAzOzAyMDQ7MDIwNTswMjA2OzAyMDc7MDIwODswMjA5OzAyMTA7MDIxMTswMjEyOzAyMTM7MDIxNDswMjE1OzA0OzA0MDE7MDQwMjswNDAzOzA0MDU7MDQwNjswNTAyOzA1MDM7MDUwNDswNTA2OzA1MDc7MDUwODswNTA5OzA3MDA7MDcwMTswNzAzOzA3MDQ7MDg7MDgwMTswODAyOzA4MDM7MDgwNDswODA1OzA4MDY7MDgwNzswODA4OzA4MDk7MDgxMjswODE1OzA4MTc7MDgyMDswODIxOzA5OzA5MDE7MDkwMzswOTA0OzA5MDU7MDkwODswOTA5OzA5MTA7MDkxMzswOTE0OzA5MTY7MDkyMTswOTIzOzA5MjQ7MDkyNTswOTI2OzA5Mjc7MDkyOTswOTM2OzA5Mzk7MDk0MDswOTQyOzA5NDM7MDk0OTswOTUwOzA5NTE7MDk1MjswOTUzOzA5NTQ7MDk1ODswOTYyOzA5Njg7MDk2OTswOTcwOzA5NzE7MDk3MjswOTgxOzA5ODM7MDk4NDswOTg4OzEzOzEzMDA7MTMwMTsxMzAyOzEzMDM7MTQwMTsxNDAyOzE0MDM7MTQwNDsxNDA2OzE0MDc7MTQwODsxNDA5OzE0MTA7MTQ1MDsxNDUxOzE0NTI7MTcwMTsxODAwOzE4MDI7MTgwMzsxODA0OzE4MDc7MTgwOTsxODEwOzE4MTE7MTgxMjsxODE0OzE4MTU7MTg3MDsxOTsxOTAwOzE5MDE7MTkwMjsxOTAzOzE5MDQ7MTkwNTsyMDsyMDAwOzIwMDE7MjAwMjsyMDAzOzIwMDQ7MjAwNjsyMDA3OzIyOzIyMDA7MjIwMTsyMjAyOzIyMDM7MjIwNTsyMzsyMzEwOzIzMTE7MjMxMjsyMzE0OzIzMTU7MjQ7MjQwMTsyNDAyOzI0MDM7MjQwNDsyNDA1OzI0MDc7MjQwODsyNTsyNTEwOzI1MTU7MjY7MjYwMTsyNjAyOzI3OzI3MDE7MjcwMjsyNzAzOzI3MDQ7MjcwNTsyNzA2OzI3MDg7MjcwOTsyNzEwOzI3MTE7MjcxMjsyNzEzOzI3MTQ7MjcxNTsyNzE2OzI3MTc7MjcxODsyNzE5OzI3MjA7MjcyMTsyNzIyOzI3MjM7MjcyNDsyNzI1OzI3MjY7MjcyNzsyNzI4OzI3Mjk7MjczMDsyNzMxOzI3MzI7MjczMzsyNzM0OzI3MzU7MjczNjsyNzM3OzI3Mzg7Mjc0MDsyNzQxOzI3NDI7Mjc0MzsyODsyODAxOzI4MDI7MjgwMzsyODA0OzI4MDU7MjgwNjsyODA4OzI4MDk7MjgxMDsyOTsyOTAxOzI5MDI7MjkwMzszMDszMDAxOzMwMDI7MzAwMzszMDA0OzMwMDU7MzAwNjszMDA3OzMwMDg7MzAwOTszMDExOzMwMTM7MzAxNDszMDIyOzMwMjM7MzAzMTszMDMyOzMwMzM7MzAzNDszMTAxOzMxMDI7MzI7MzIwMDszMjAxOzMyMDI7MzIwMzszMzszMzAwOzMzMDE7MzMwMjszMzAzOzMzMDQ7MzMwNTszMzA2OzMzMDc7MzMwODszMzEwOzMzMTE7MzMxMjszMzEzOzM0OzM0MDE7MzQwMjszNDAzOzM0MDQ7MzQwNTszNDA2OzM0MDc7MzQwOTszNTszNTAxOzM1MDI7MzUwMzszNTExOzM2OzM2MDE7MzYwMjszNjAzOzM2MDQ7Mzc7MzcwMTszNzAyOzM3MDM7MzcwNDszNzA1OzM4OzM4MDE7MzgwMjszODAzOzM4MDQ7Mzk7MzkxMDszOTE1OzM5MjA7MzkyNTszOTMwOzM5MzE7MzkzMjs0MDAxOzQxOzQxMDE7NDEwMjs0MTAzOzQxMDQ7NDEwNTs0MTA2OzQyOzQyMDE7NDIwMjs0MjAzOzQyMDQ7NDIwNTs0MjA2OzQzMDA7NDMwMTs0MzAyOzQ0OzQ0MDE7NDQwMjs0NDAzOzQ0MDQ7NDU7NDUwMTs0NTAyOzQ1MDM7NDUwNDs0NTA1OzQ1MDY7NDUwNzs0NTA4OzQ1MDk7NDUxMDs0NTExOzQ2MDE7NDYwMjs0NjAzOzQ2MDU7NDYwNjs0Nzs0NzAxOzQ3MDI7NDcwMzs0NzA0OzQ4MDA7NDgwMTs0ODAyOzQ4MDM7NDgwNDs0OTs0OTAxOzQ5MDI7NTE7NTEwMTs1MTAyOzUxMDM7NTEwNDs1MTA1OzUxMDY7NTI7NTIwMTs1MjAyOzUyMDM7NTIwNDs1MjA1OzUyMDc7NTM7NTMwMTs1MzE4OzUzMjI7NTMyNDs1MzI1OzUzMjg7NTMyOTs1MzMxOzUzMzY7NTM0MDs1Mzc2OzUzNzc7NTM3ODs1MzgzOzU0OzU0MDA7NTQwMTs1NTs1NTAxOzU1MDI7NTYwMDs1NjAxOzU2MDI7NTYwMzs1NjA0OzU2MDU7NTYwNjs1NjA3OzU2MDg7NTYwOTs1NjEwOzU2MTM7NTcwMTs1NzAyOzU5MDE7NjA7NjAwMTs2MDAyOzYwMDM7NjE7NjEwMTs2Mjs2MjA1OzYyMDc7NjMwMDs5OTs5OTAxOzk5MDI7OTkwNDs5OTA1Ozk5MDg7OTkwOSIsImluZm8iOnsiamVyYXJxdWlhIjpbMSwxLDEsNSwxLDMwLDEsMSwxLDM0MzMsMjE0Ml0sInRyYXphYmlsaWRhZCI6MzI4MjE3LCJ0ZWNub2xvZ2lhSWQiOjcsImNhbWJpYUNsYXZlIjpmYWxzZSwidXN1YXJpbyI6eyJub21icmUxIjoiUkVJTkVSSU8iLCJub21icmUyIjoiKiIsImFwZWxsaWRvMSI6Ik1PUkVOTyIsImFwZWxsaWRvMiI6Ik9DQU1QTyIsImlkZW50aWZpY2FjaW9uIjoiMTAwMzMyODQiLCJlbWFpbCI6InJlaW5lcmlvLm1vcmVub0Bjb2Rlc2EuY29tLmNvIiwiaWQiOjIxNDIsInR1cm5vRGlhSWQiOjQ4MX0sImRpcmVjY2lvbk1hYyI6IjAwOjA5OjBGOkFBOjAwOjAxIiwidXN1YXJpb1ByZXBhZ28iOmZhbHNlLCJzYWxkb1ByZXBhZ28iOjAuMCwiZXF1aXBvSWQiOiIzNDMzIiwiaXNWYWxpZGFMZWN0b3JFcXVpcG8iOmZhbHNlLCJlbXByZXNhTml0IjoiODAwMDAxNTIwIn0sImV4cCI6MTY1NDgwNzE2M30.t-fXPE0M99_DDZJIQSl1BT3wTBD1nL004fqDzK1icszuffuaswoekCngmWn7KM88iw4DdkVZzuqdjCPcr9lnRw');       
    }

    ngOnInit() {
        this.primengConfig.ripple = true;
    }

    onSidebarClick(event: Event): void {
        this.sidebarClick = true;
    }

    onTabClick(event: Event, index: number): void {
        if (this.activeTabIndex === index) {
            this.sidebarActive = !this.sidebarActive;
        } else {
            this.activeTabIndex = index;
            this.sidebarActive = true;
        }

        event.preventDefault();
    }

    onTopbarMenuButtonClick(event: Event): void {
        this.topbarItemClick = true;
        this.topbarMenuActive = !this.topbarMenuActive;

        event.preventDefault();
    }

    onTopbarItemClick(event: Event, item): void {
        this.topbarItemClick = true;

        if (this.activeTopbarItem === item) {
            this.activeTopbarItem = null;
        } else {
            this.activeTopbarItem = item;
        }

        event.preventDefault();
    }

    onTopbarSubItemClick(event): void {
        const search = document.location.search.replace('?', '');
        const returnUrl = 'path=' + document.location.pathname + '&' + search;
        event.preventDefault();
        this.authService.logOff(returnUrl);
    }

    get overlay(): boolean {
        return this.layoutMode === MenuOrientation.OVERLAY;
    }

    isDesktop(): boolean {
        return window.innerWidth > 1024;
    }

}
