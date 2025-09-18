
using EmployeeApp.Controllers;
using EmployeeApp.Models;
using EmployeeApp.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using Moq;
using NUnit.Framework;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace EmployeeApi.Tests
{
    [TestFixture]
    public class EmployeeControllerTest
    {
        private Mock<EmpService> _mockService;
        private EmployeeController _controller;

        [SetUp]
        public void Setup()
        {
            _mockService = new Mock<EmpService>();
            var logger = Mock.Of<ILogger<EmployeeController>>();
            _controller = new EmployeeController(_mockService.Object, logger);
        }

        [Test]
        public async Task GetAll_ShouldReturnOk_WithEmployeeList()
        {
            // Arrange
            var employees = new List<Employee>
            {
                new Employee { Id = 1, Name = "Alice", Address = "Delhi", Salary = 50000 }
            };
            _mockService.Setup(s => s.GetAllAsync()).ReturnsAsync(employees);

            // Act
            var result = await _controller.GetAll();

            // Assert
            var okResult = result.Result as OkObjectResult;
            Assert.That(okResult, Is.Not.Null, "Expected OkObjectResult");

            var data = okResult.Value as IEnumerable<Employee>;
            Assert.That(((List<Employee>)data).Count, Is.EqualTo(1));
        }

        [Test]
        public async Task Get_ShouldReturnNotFound_WhenEmployeeDoesNotExist()
        {
            // Arrange
            _mockService.Setup(s => s.GetByIdAsync(It.IsAny<int>())).ReturnsAsync((Employee)null);

            // Act
            var result = await _controller.Get(99);

            // Assert
            Assert.That(result.Result, Is.InstanceOf<NotFoundResult>());
        }
    }
}