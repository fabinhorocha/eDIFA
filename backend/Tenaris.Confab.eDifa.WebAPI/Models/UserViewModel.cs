using System;
using System.Collections.Generic;
using System.DirectoryServices;
using System.Linq;
using System.Security.Principal;
using System.Web;
using Tenaris.Confab.eDifa.Domain.Entities;

namespace Tenaris.Confab.eDifa.WebAPI.Models
{
    public class UserViewModel
    {
        public string Login { get; set; }

        public string Name { get; set; }

        public string Domain { get; set; }

        public List<GroupViewModel> Groups { get; set; }

        public bool ReadOnly { get; set; }

        public bool Maintance { get; set; }

        public bool Configuration { get; set; }

        public string Picture { get; set; }


        public static UserViewModel GetUser()
        {
            var user = new UserViewModel();
            try
            {
                string sid = HttpContext.Current.Request.LogonUserIdentity.User.ToString();
                string path = String.Format("LDAP://<SID={0}>", sid.ToString());
                DirectoryEntry userEntry = new DirectoryEntry(path, null, null, AuthenticationTypes.Secure);

                user.Login = HttpContext.Current.Request.LogonUserIdentity.Name.Split('\\').Count() > 0 ?
                HttpContext.Current.Request.LogonUserIdentity.Name.Split('\\')[1].ToString() : HttpContext.Current.Request.LogonUserIdentity.Name;
                user.Name = userEntry.Properties["displayName"][0] as string;
                user.Picture = "assets/images/male.png";
            }
            catch
            {
                user.Name = HttpContext.Current.Request.LogonUserIdentity.Name.Split('\\').Count() > 0 ?
              HttpContext.Current.Request.LogonUserIdentity.Name.Split('\\')[1].ToString() : HttpContext.Current.Request.LogonUserIdentity.Name;
                user.Login = user.Name;
            }

            user.Domain = HttpContext.Current.Request.LogonUserIdentity.Name.Split('\\').Count() > 0 ?
               HttpContext.Current.Request.LogonUserIdentity.Name.Split('\\')[0].ToString() : "";
            user.Groups = new List<GroupViewModel>();

            foreach (IdentityReference group in HttpContext.Current.Request.LogonUserIdentity.Groups)
            {
                try
                {
                    var name = group.Translate(typeof(NTAccount)).ToString().Split('\\').Count() > 0 ?
                        group.Translate(typeof(NTAccount)).ToString().Split('\\')[1].ToString() : group.Translate(typeof(NTAccount)).ToString().Split('\\')[0].ToString();
                    var domain = group.Translate(typeof(NTAccount)).ToString().Split('\\').Count() > 0 ?
                        group.Translate(typeof(NTAccount)).ToString().Split('\\')[0].ToString() : "";

                    user.Groups.Add(new GroupViewModel { Name = name, Domain = domain });
                }
                catch (Exception ex) { }
            }

      


            return user;
        }
    }
}