using AutoMapper;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using Tenaris.Confab.eDifa.Domain.Entities;
using Tenaris.Confab.eDifa.WebAPI; 
using Tenaris.Confab.eDifa.WebAPI.Models;

namespace Tenaris.Confab.eDifa.WebAPI
{
    public class AutoMapperConfig
    {
        public static IConfigurationProvider Initialize()
        {
            Mapper.Initialize((config) =>
            {
                config.CreateMap<DateTime?, DateTime?>().ConvertUsing<NullDateTimePassThrough>();
                config.CreateMissingTypeMaps = true;
            });

            return Mapper.Configuration;
        }
    }

    internal class NullDateTimePassThrough : ITypeConverter<DateTime?, DateTime?>
    {
        public DateTime? Convert(DateTime? source, DateTime? destination, ResolutionContext context)
        {
            return source;
        }
    }
}