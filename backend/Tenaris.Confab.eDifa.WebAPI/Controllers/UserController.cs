using AutoMapper;
using System;
using System.Collections.Generic;
using System.DirectoryServices;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Security.Principal;
using System.Web;
using System.Web.Http;
using Tenaris.Confab.eDifa.Domain.Entities;
using Tenaris.Confab.eDifa.Services;
using Tenaris.Confab.eDifa.WebAPI.Models;

namespace Tenaris.Confab.eDifa.WebAPI.Controllers
{
    [RoutePrefix("api/User")]
    public class UserController : ApiController
    {
        
        private IMapper _Mapper;

        public UserController(IMapper Mapper)
        {
            _Mapper = Mapper;            
        }

        [Route("GetUser")]
        public UserViewModel GetUser()
        {
            return UserViewModel.GetUser();
            
        }

    }
}
